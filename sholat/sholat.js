const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-sholat-v1';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
// h[id] = {t,s,i,r: langkah selesai; hafal: tanggal setoran; due: tanggal muroja'ah; k: urutan jarak}
let S={k:null,h:{},poin:0,st:[],har:null,sayyid:false,mesin:false,doawudhu:true,latin:true,lambat:false,hist:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
const K=()=>S.k||'peci';
const isi=id=>BACAAN[id].p.map(p=>p.map((t,j)=>t.replace(/\{s\}/g,S.sayyid?['سَيِّدِنَا ','sayyidinaa ','junjungan kami '][j]:'')));
const LANGKAH=[['t','Dengar dan tirukan','👂'],['s','Susun potongannya','🧩'],['i','Isi yang hilang','🔍'],['r','Baca tanpa melihat','🌙']];
const H=id=>S.h[id]||{};
const nyala=id=>{const h=H(id);if(h.hafal)return 3;const n=LANGKAH.filter(([k])=>h[k]).length;return n>=3?2:n?1:0};
const banyakHafal=()=>HAFAL.filter(id=>H(id).hafal).length;
const perluUlang=()=>HAFAL.filter(id=>H(id).hafal&&H(id).due<=hari());
const JARAK=[1,3,7,14,30];

let layar=()=>{};
function pindah(f){stopSuara();if(MR)berhentiRekam();tutup();layar=f;f();app.scrollTop=0}
let tT;function toast(m,ms=2800){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f,bunyi='tap')=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{if(bunyi)sfx(bunyi);f(b,e)});
function poin(n){S.poin+=n;save();const k=$('#kn');if(k)k.textContent=S.poin}
// misi harian: satu hafalan atau pengulangan, satu panduan, satu permainan
const MISI=[['hafal','Satu langkah hafalan','🏮'],['panduan','Satu panduan sampai selesai','🕌'],['main','Satu permainan','🧩']];
function misi(){if(!S.har||S.har.d!==hari())S.har={d:hari(),p:{}};return S.har}
function catat(k){const h=misi();S.hist[hari()]=(S.hist[hari()]||0)+1;if(!h.p[k]){h.p[k]=1;if(MISI.every(m=>h.p[m[0]])){poin(5);setTimeout(()=>toast('Tiga misi hari ini selesai! Dapat 5 bintang tambahan.'),1200)}}save()}

function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><button class="pill" id="pn" aria-label="Bintang dan stiker">⭐ <span id="kn">${S.poin}</span></button>`;
 if(back)$('#bk').onclick=()=>{sfx('tap');pindah(back)};$('#pn').onclick=()=>{sfx('tap');pindah(stiker)}}

// ---------- beranda ----------
function pilihTokoh(){modal(`<h2>Siapa yang belajar sholat?</h2><p>Pilih gambar yang akan menemanimu.</p><div class="tokoh"><button data-k="peci">${pose('takbir','peci')}Pakai peci</button><button data-k="mukena">${pose('takbir','mukena')}Pakai mukena</button></div>`);
 on('[data-k]',b=>{S.k=b.dataset.k;save();tutup();layar()})}
function beranda(){kepala('Ayo Sholat');const h=misi(),u=perluUlang().length,m=MISI.filter(x=>h.p[x[0]]).length;
 const pintu=[['wudhu','Wudhu',wudhu('wajah',K()),`${WUDHU.length} langkah dan doanya`],['sholat','Sholat',pose('rukuk',K()),'Gerakan dan bacaannya'],['hafal','Hafalan',lentera(3),`${banyakHafal()} dari ${HAFAL.length} lentera menyala`],['doa','Doa setelah sholat',pose('doa',K(),'60 20 180 200'),'Dzikir dan doa orang tua']];
 app.innerHTML=`<div class="home">${masjid()}<div class="tali" aria-hidden="true">${HAFAL.map((id,i)=>`<span style="--i:${i}">${lentera(nyala(id))}</span>`).join('')}</div>
 <div class="pintu">${pintu.map(([k,n,g,s])=>`<button data-p="${k}"><span class="lk">${g}</span><b>${n}</b><small>${s}</small></button>`).join('')}</div>
 <nav class="dock"><button id="ms"><i>🎯</i>Misi hari ini<span class="dot ${m===3?'ok':''}">${m}/3</span></button><button id="ul"><i>🔁</i>Ulang hafalan${u?`<span class="dot">${u}</span>`:''}</button><button id="mn"><i>🧩</i>Main</button><button id="sk"><i>🎁</i>Stiker${S.poin>=10*(S.st.length+1)&&S.st.length<STIKER.length?'<span class="dot">!</span>':''}</button><button id="ot"><i>👪</i>Ayah dan Ibu</button></nav></div>`;
 on('[data-p]',b=>pindah({wudhu:halWudhu,sholat:pilihSholat,hafal:halHafal,doa:halSesudah}[b.dataset.p]));
 on('#ms',()=>modalMisi());on('#ul',()=>pindah(halUlang));on('#mn',()=>pindah(halMain));on('#sk',()=>pindah(stiker));on('#ot',gerbang);if(!S.k)pilihTokoh()}
function modalMisi(){const h=misi();modal(`<h2>Misi hari ini</h2><div class="misi">${MISI.map(([k,t,i])=>`<div class="${h.p[k]?'ok':''}"><i>${i}</i><span>${t}</span><b>${h.p[k]?'✓':''}</b></div>`).join('')}</div><p>Selesaikan ketiganya untuk 5 bintang tambahan.</p><button class="btn" id="tt">Oke</button>`);on('#tt',tutup)}

// ---------- kartu bacaan ----------
function kartu(id,o={}){const b=BACAAN[id],p=isi(id),a=o.dari||0,z=o.sampai??p.length-1,ada=adaSuara(id,a,z);
 return `<section class="krt ${b.utama?'ut':''}" data-id="${id}" data-a="${a}" data-z="${z}"><div class="kh"><h3>${o.judul||b.n}${b.x&&b.x<10?` <em>${b.x} kali</em>`:''}</h3>${ada?`<button class="bun" data-sr="1" aria-label="Dengarkan ${b.n}">🔊 Dengar</button>`:''}</div>
 <div class="ptg">${p.slice(a,z+1).map((x,i)=>`<div class="pt ${o.tutup?'tup':''}" data-i="${a+i}" ${o.tutup?'role="button" tabindex="0"':''}><p class="ar" lang="ar" dir="rtl">${x[0]}</p>${S.latin?`<p class="lt">${x[1]}</p>`:''}<p class="id">${x[2]}</p></div>`).join('')}</div></section>`}
function pasangKartu(){on('[data-sr]',b=>{const s=b.closest('.krt'),aktif=b.dataset.on;stopSuara();document.querySelectorAll('[data-sr]').forEach(x=>{delete x.dataset.on;x.innerHTML='🔊 Dengar'});document.querySelectorAll('.pt.main').forEach(x=>x.classList.remove('main'));if(aktif)return;b.dataset.on=1;b.innerHTML='⏹ Berhenti';
  putarSemua(s.dataset.id,+s.dataset.a,+s.dataset.z,1,i=>{s.querySelectorAll('.pt').forEach(x=>x.classList.toggle('main',+x.dataset.i===i));if(i<0){delete b.dataset.on;b.innerHTML='🔊 Dengar'}})},null);
 on('.pt.tup',b=>b.classList.remove('tup'))}

// ---------- pemandu langkah (wudhu, sholat, setelah sholat) ----------
function pemandu({judul,L,gambar,atas,isiKartu,back,akhir}){let i=0;const tampil=()=>{stopSuara();const l=L[i];kepala(judul,back);
  app.innerHTML=`<div class="pand"><div class="gbr">${atas?`<span class="rk">${atas(l)}</span>`:''}${gambar(l)}</div><div class="ket"><div class="gul"><p class="no">Langkah ${i+1} dari ${L.length}</p><h2>${l.n}${l.x?` <em>${l.x} kali</em>`:''}</h2><ul>${l.c.map(c=>`<li>${c}</li>`).join('')}</ul>${isiKartu(l)}</div>
  <div class="nav"><button class="btn w" id="mu" ${i?'':'disabled'}>Kembali</button><div class="bar" aria-hidden="true"><i style="width:${(i+1)/L.length*100}%"></i></div><button class="btn" id="ma">${i<L.length-1?'Lanjut':'Selesai'}</button></div></div></div>`;
  pasangKartu();pasangHitung();on('#mu',()=>{i--;tampil()});on('#ma',()=>{if(i<L.length-1){i++;tampil()}else{stopSuara();akhir()}})};tampil()}
function rayakan(judul,teks,n,lanjut){poin(n);sfx('nyala');modal(`<div class="len">${lentera(3)}</div><h2>${judul}</h2><p>${teks}</p><p class="dapat">+${n} ⭐</p><button class="btn" id="tt">Lanjut</button>`);on('#tt',()=>{tutup();lanjut()})}
function halWudhu(){pemandu({judul:'Cara Berwudhu',L:WUDHU,back:beranda,gambar:l=>wudhu(l.g,K()),
 isiKartu:l=>(l.w?'<p class="wj">Bagian ini rukun wudhu, jangan sampai terlewat.</p>':'')+(l.b?kartu(l.b):'')+(l.d&&S.doawudhu?`<section class="krt tbh"><div class="kh"><h3>Doa tambahan <em>boleh tidak dibaca</em></h3></div><div class="ptg"><div class="pt"><p class="ar" lang="ar" dir="rtl">${l.d[0]}</p>${S.latin?`<p class="lt">${l.d[1]}</p>`:''}<p class="id">${l.d[2]}</p></div></div></section>`:''),
 akhir:()=>{catat('panduan');rayakan('Wudhumu selesai!','Badan bersih, hati tenang. Sekarang siap sholat.',2,()=>pindah(beranda))}})}
let tutupBacaan=false;
function pilihSholat(){kepala('Pilih Sholat',beranda);
 app.innerHTML=`<div class="page"><div class="wkt">${Object.entries(WAKTU).map(([k,w])=>`<button data-w="${k}" class="w-${k}"><b>${w[0]}</b><span>${w[1]} rakaat</span></button>`).join('')}</div>
 <h2>Cara menampilkan bacaan</h2><div class="tabs"><button data-t="0" class="${tutupBacaan?'':'on'}">Tampilkan semua</button><button data-t="1" class="${tutupBacaan?'on':''}">Tutup dulu, aku coba hafalan</button></div>
 <h2>Kenali gerakannya</h2><div class="grk">${URUT_GERAK.map(k=>`<button data-g="${k}">${pose(GERAK[k].g,K())}<b>${GERAK[k].n}</b></button>`).join('')}</div></div>`;
 on('[data-w]',b=>pindah(()=>jalanSholat(b.dataset.w)));on('[data-t]',b=>{tutupBacaan=b.dataset.t==='1';pilihSholat()});
 on('[data-g]',b=>{const g=GERAK[b.dataset.g];modal(`<div class="gb">${pose(g.g,K())}</div><h2>${g.n}</h2><ul>${g.c.map(c=>`<li>${c}</li>`).join('')}</ul>${(g.b||[]).map(id=>kartu(id,g.pot&&id==='shalawat'?{sampai:0}:{})).join('')}<button class="btn" id="tt">Tutup</button>`,'lebar');pasangKartu();on('#tt',()=>{stopSuara();tutup()})})}
function jalanSholat(w){const [n,r]=WAKTU[w];pemandu({judul:`Sholat ${n}`,L:langkahSholat(w),back:pilihSholat,gambar:l=>pose(l.g,K()),atas:l=>`Rakaat ${l.r} dari ${r}`,
 isiKartu:l=>(l.tk?'<p class="wj">Ucapkan “Allaahu akbar” saat berpindah ke gerakan ini.</p>':'')+(l.b||[]).map(id=>kartu(id,{tutup:tutupBacaan,...(l.pot&&id==='shalawat'?{sampai:0,judul:'Shalawat (bagian pertama)'}:{}),...(l.surah&&id!=='fatihah'&&id!=='iftitah'?{judul:BACAAN[id].n+' (boleh surah lain)'}:{})})).join('')+(tutupBacaan&&l.b?'<p class="soft">Baca dulu dari hafalan, lalu ketuk untuk melihat.</p>':''),
 akhir:()=>{catat('panduan');rayakan('Alhamdulillah, sholat selesai!','Setelah salam, jangan lupa dzikir dan doa untuk Ayah dan Ibu.',3,()=>pindah(halSesudah))}})}
let hit=0;
function halSesudah(){pemandu({judul:'Doa Setelah Sholat',L:SESUDAH,back:beranda,gambar:l=>pose(l.ut||l.b==='sapujagat'?'doa':'iftirasy',K()),
 isiKartu:l=>{hit=0;return kartu(l.b)+(l.hit?`<button class="btr" id="btr" data-n="${l.hit}" aria-label="Butir tasbih"><svg viewBox="0 0 200 200" aria-hidden="true">${Array.from({length:33},(_,i)=>{const a=(i/33*2-.5)*Math.PI;return `<circle cx="${100+84*Math.cos(a)}" cy="${100+84*Math.sin(a)}" r="6.6"/>`}).join('')}</svg><b id="ht">0</b></button>`:'')},
 akhir:()=>{catat('panduan');rayakan('Doamu sudah selesai','Semoga Allah mengabulkan doamu dan menyayangi Ayah dan Ibu.',2,()=>pindah(beranda))}})}
function pasangHitung(){const b=$('#btr');if(!b)return;b.onclick=()=>{const n=+b.dataset.n;if(hit>=n)return;hit++;sfx(hit===n?'ok':'butir');b.querySelectorAll('circle')[hit-1].classList.add('on');$('#ht').textContent=hit;if(hit===n){b.classList.add('ok');toast('Lengkap 33 kali. Lanjut, ya!')}}}

// ---------- hafalan ----------
function halHafal(){kepala('Hafalan',beranda);app.innerHTML=`<div class="page"><p class="bk">Setiap bacaan punya satu lentera. Selesaikan langkahnya, lalu setor ke Ayah atau Ibu supaya lenteranya menyala terang.</p>${RAK.map(([n,a])=>`<h2>${n}</h2><div class="rak">${a.map(id=>{const h=H(id),b=BACAAN[id];return `<button data-id="${id}" class="${b.utama?'ut':''}"><span class="ln">${lentera(nyala(id))}</span><span><b>${b.n}</b><small>${h.hafal?(h.due<=hari()?'Waktunya diulang':'Hafal'):nyala(id)?`${LANGKAH.filter(([k])=>h[k]).length} dari 4 langkah`:b.extra?'Tambahan':`${b.p.length} potongan`}</small></span></button>`}).join('')}</div>`).join('')}</div>`;
 on('[data-id]',b=>pindah(()=>satuHafal(b.dataset.id)))}
function satuHafal(id){const b=BACAAN[id],h=H(id),sel=LANGKAH.filter(([k])=>h[k]).length,nx=LANGKAH.find(([k])=>!h[k]&&!(k==='s'&&b.p.length<2));kepala(b.n,halHafal);
 app.innerHTML=`<div class="page dua"><div>${kartu(id)}<p class="soft">${b.k}</p></div><div class="lgk"><div class="len">${lentera(nyala(id))}</div>${LANGKAH.map(([k,n,i])=>k==='s'&&b.p.length<2?'':`<button data-l="${k}" class="${h[k]?'ok':''} ${nx&&nx[0]===k?'nx':''}"><i>${i}</i><span>${n}</span><b>${h[k]?'✓':''}</b></button>`).join('')}<button data-l="setor" class="str ${h.hafal?'ok':''} ${!nx&&!h.hafal?'nx':''}"><i>👪</i><span>Setor ke Ayah atau Ibu</span><b>${h.hafal?'✓':''}</b></button>${h.hafal?`<p class="soft">Disetor ${tgl(h.hafal)}. Ulangi lagi ${h.due<=hari()?'hari ini':tgl(h.due)}.</p>`:''}</div></div>`;
 pasangKartu();on('[data-l]',x=>{const k=x.dataset.l;if(k==='setor'&&sel<1&&!h.hafal)return toast('Coba dulu langkah pertama, ya.');pindah(()=>({t:tirukan,s:susun,i:isiHilang,r:tanpaLihat,setor})[k](id))})}
const tgl=d=>new Date(d+'T12:00').toLocaleDateString('id-ID',{day:'numeric',month:'long'});
function tuntas(id,k,n,teks){const h=S.h[id]=S.h[id]||{},baru=!h[k];h[k]=1;catat('hafal');rayakan(baru?'Lenteramu makin terang!':'Bagus, sudah diulang!',teks,baru?n:1,()=>pindah(()=>satuHafal(id)))}
// 1. dengar dan tirukan
function tirukan(id){const p=isi(id);let i=0,kali=3;const tampil=()=>{kepala(BACAAN[id].n,()=>satuHafal(id));const s=sumberSuara(id,i);
 app.innerHTML=`<div class="fok"><p class="no">Potongan ${i+1} dari ${p.length}</p><div class="besar pt"><p class="ar" lang="ar" dir="rtl">${p[i][0]}</p><p class="lt">${p[i][1]}</p><p class="id">${p[i][2]}</p></div>
 ${s?`<div class="row mid"><button class="btn g" id="dg">🔊 Dengar ${kali} kali</button><button class="btn w s" id="kl">Ganti: ${kali===3?1:3} kali</button><button class="btn w s" id="lb">${S.lambat?'🐢 Pelan':'🐇 Biasa'}</button></div>${s==='mesin'?'<p class="soft">Ini suara perangkat. Cek ucapannya bersama Ayah atau Ibu.</p>':''}`:'<p class="bk">Belum ada suara untuk potongan ini. Minta Ayah atau Ibu membacakan, atau merekamnya di menu “Ayah dan Ibu”.</p>'}
 <p class="aj">Sekarang giliranmu. Ucapkan 3 kali sambil melihat tulisannya.</p><div class="row mid"><button class="btn w" id="mu" ${i?'':'disabled'}>Kembali</button><button class="btn" id="ma">${i<p.length-1?'Sudah, lanjut':'Sudah semua!'}</button></div></div>`;
 on('#dg',()=>putarSemua(id,i,i,kali,x=>$('.besar')&&$('.besar').classList.toggle('main',x>=0)),null);on('#kl',()=>{stopSuara();kali=kali===3?1:3;tampil()});on('#lb',()=>{stopSuara();S.lambat=!S.lambat;save();tampil()});
 on('#mu',()=>{stopSuara();i--;tampil()});on('#ma',()=>{stopSuara();if(i<p.length-1){i++;tampil()}else tuntas(id,'t',1,'Kamu sudah menirukan semua potongannya.')})};tampil()}
const pot=(x,ar=1)=>`${ar?`<span class="ar" lang="ar" dir="rtl">${x[0]}</span>`:''}<span class="lt">${x[1]}</span>`;
// 2. susun; bacaan panjang dibagi per 5 potongan
function susun(id){const p=isi(id),bag=[];const n=Math.ceil(p.length/5),bs=Math.ceil(p.length/n);for(let a=0;a<p.length;a+=bs)bag.push(p.slice(a,a+bs).length<2&&bag.length?[...bag.pop(),...p.slice(a,a+bs)]:p.slice(a,a+bs));let b=0;
 const ronde=()=>{const t=bag[b],ac_=kocok(t.map((_,i)=>i));let isi_=0;kepala(BACAAN[id].n,()=>satuHafal(id));
 app.innerHTML=`<div class="fok"><p class="no">${bag.length>1?`Bagian ${b+1} dari ${bag.length}. `:''}Ketuk potongannya sesuai urutan.</p><div class="slot">${t.map((_,i)=>`<div data-s="${i}">${i+1}</div>`).join('')}</div><div class="kpg">${ac_.map(i=>`<button data-i="${i}">${pot(t[i])}</button>`).join('')}</div></div>`;
 on('[data-i]',x=>{const i=+x.dataset.i;if(t[i][0]===t[isi_][0]){const s=$(`[data-s="${isi_}"]`);s.innerHTML=pot(t[isi_]);s.classList.add('ok');x.disabled=true;x.classList.add('hil');sfx('ok');if(++isi_===t.length)setTimeout(()=>{if(b<bag.length-1){b++;ronde()}else tuntas(id,'s',1,'Semua potongan sudah berurutan.')},700)}else{sfx('no');x.classList.add('gyg');setTimeout(()=>x.classList.remove('gyg'),400);toast(`Belum. Setelah nomor ${isi_||1}, apa lanjutannya?`)}},null)};ronde()}
// 3. isi yang hilang
function pengecoh(benar,id,n=2){const sama=isi(id).filter(x=>x[0]!==benar[0]),lain=kocok(HAFAL.filter(x=>x!==id)).flatMap(x=>isi(x));const out=[];for(const x of [...kocok(sama),...lain])if(x[0]!==benar[0]&&x[1]!==benar[1]&&!out.some(o=>o[0]===x[0])){out.push(x);if(out.length===n)break}return out}
function isiHilang(id){const p=isi(id),q=p.length===1?[0]:kocok(p.map((_,i)=>i)).slice(0,Math.min(5,p.length));let j=0;const soal=()=>{const i=q[j],pl=kocok([p[i],...pengecoh(p[i],id)]),a=Math.max(0,i-1),z=Math.min(p.length-1,i+1);kepala(BACAAN[id].n,()=>satuHafal(id));
 app.innerHTML=`<div class="fok"><p class="no">Soal ${j+1} dari ${q.length}. ${p.length===1?`Yang mana ${BACAAN[id].n}?`:'Potongan mana yang hilang?'}</p><div class="alur">${p.map((x,k)=>k<a||k>z?'':k===i?`<div class="hlg" id="hl">?<p class="id">${x[2]}</p></div>`:`<div>${pot(x)}</div>`).join('')}</div><div class="kpg">${pl.map((x,k)=>`<button data-k="${k}">${pot(x)}</button>`).join('')}</div></div>`;
 on('[data-k]',x=>{if(pl[+x.dataset.k][0]===p[i][0]){sfx('ok');x.classList.add('bnr');$('#hl').innerHTML=pot(p[i]);$('#hl').classList.add('ok');document.querySelectorAll('[data-k]').forEach(y=>y.disabled=true);setTimeout(()=>{if(j<q.length-1){j++;soal()}else tuntas(id,'i',1,'Kamu tahu semua potongan yang hilang.')},900)}else{sfx('no');x.disabled=true;x.classList.add('slh')}},null)};soal()}
// 4. baca tanpa melihat, dengan rekaman suara sendiri (tidak disimpan)
function tanpaLihat(id,ulang){const p=isi(id);let url=null;kepala(BACAAN[id].n,ulang?halUlang:()=>satuHafal(id));
 app.innerHTML=`<div class="fok"><p class="no">Baca seluruh ${BACAAN[id].n} dari hafalan. Kalau lupa, ketuk kotaknya untuk mengintip.</p><div class="ints">${p.map((x,i)=>`<button data-i="${i}"><span class="nm">${i+1}</span><span class="tt">${pot(x)}</span></button>`).join('')}</div>
 ${window.MediaRecorder&&navigator.mediaDevices?'<div class="row mid"><button class="btn w s" id="rk">🎙️ Rekam suaraku</button><button class="btn w s" id="dk" hidden>▶ Dengarkan suaraku</button></div>':''}<p class="aj" id="hs">Belum mengintip</p><div class="row mid"><button class="btn w" id="lp">Masih ada yang lupa</button><button class="btn g" id="lc">Lancar!</button></div></div>`;
 on('.ints button',b=>{b.classList.toggle('bk2');b.classList.add('pernah');const n=document.querySelectorAll('.pernah').length;$('#hs').textContent=`Mengintip ${n} potongan`});
 const rk=$('#rk');if(rk)rk.onclick=async()=>{if(MR){const b=await berhentiRekam();if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);rk.textContent='🎙️ Rekam lagi';$('#dk').hidden=false}else{stopSuara();try{await mulaiRekam();rk.textContent='⏹ Selesai merekam'}catch(e){toast('Mikrofon belum diizinkan. Minta bantuan Ayah atau Ibu.')}}};
 on('#dk',()=>{stopSuara();mainkan(url)},null);
 on('#lp',()=>{if(ulang){const h=S.h[id];h.k=0;h.due=hari(1);save();toast('Tidak apa-apa. Besok kita ulangi lagi.');return pindah(()=>satuHafal(id))}toast('Tidak apa-apa. Baca lagi pelan-pelan, lalu coba sekali lagi.');pindah(()=>satuHafal(id))});
 on('#lc',()=>{if(document.querySelectorAll('.pernah').length>p.length/2)return toast('Kamu masih sering mengintip. Coba sekali lagi, pasti bisa!');if(ulang){const h=S.h[id];h.k=Math.min(JARAK.length-1,(h.k||0)+1);h.due=hari(JARAK[h.k]);catat('hafal');return rayakan('Hafalanmu terjaga!',`Kita ulangi lagi ${tgl(h.due)}.`,2,()=>pindah(halUlang))}tuntas(id,'r',2,'Kamu bisa membacanya tanpa melihat. Sekarang siap disetor.')})}
// setoran: Ayah/Ibu menahan tombol dua detik
function tahan(s,f){const b=$(s);let t;const mulai=e=>{e.preventDefault();b.classList.add('th');clearTimeout(t);t=setTimeout(()=>{b.classList.remove('th');f()},1500)},henti=()=>{clearTimeout(t);b.classList.remove('th')};b.onpointerdown=mulai;b.onpointerup=b.onpointerleave=b.onpointercancel=henti;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)mulai(e)};b.onkeyup=henti}
function setor(id){kepala('Setoran',()=>satuHafal(id));app.innerHTML=`<div class="page dua"><div><p class="bk">Berikan perangkat ini ke Ayah atau Ibu. Bacalah dari hafalan, Ayah atau Ibu yang menyimak.</p>${kartu(id)}</div><div class="lgk"><h2>Untuk Ayah dan Ibu</h2><p class="soft">Kalau bacaannya sudah lancar dan benar, tahan tombol hijau sampai penuh.</p><button class="btn g tahan" id="ya">Tahan: sudah hafal</button><button class="btn w" id="bl">Belum, latihan lagi</button></div></div>`;pasangKartu();
 tahan('#ya',()=>{const h=S.h[id]=S.h[id]||{},baru=!h.hafal;h.hafal=hari();h.k=0;h.due=hari(1);catat('hafal');rayakan(`${BACAAN[id].n} sudah hafal!`,`Lenteranya menyala terang. ${banyakHafal()} dari ${HAFAL.length} lentera sudah menyala.`,baru?5:1,()=>pindah(beranda))});
 on('#bl',()=>pindah(()=>satuHafal(id)))}
function halUlang(){const a=perluUlang();kepala('Ulang Hafalan',beranda);const nanti=HAFAL.filter(id=>H(id).hafal&&H(id).due>hari()).sort((x,y)=>H(x).due<H(y).due?-1:1);
 app.innerHTML=`<div class="page"><p class="bk">${a.length?'Bacaan ini waktunya diulang supaya tidak lupa.':banyakHafal()?'Hari ini tidak ada yang perlu diulang. Hebat!':'Belum ada bacaan yang disetor. Mulai dari yang pendek di menu Hafalan, ya.'}</p><div class="rak">${[...a,...nanti].map(id=>`<button data-id="${id}"><span class="ln">${lentera(3)}</span><span><b>${BACAAN[id].n}</b><small>${H(id).due<=hari()?'Ulangi hari ini':'Ulangi '+tgl(H(id).due)}</small></span></button>`).join('')}</div>${banyakHafal()?'':'<button class="btn" id="kh">Buka Hafalan</button>'}</div>`;
 on('[data-id]',b=>pindah(()=>H(b.dataset.id).due<=hari()?tanpaLihat(b.dataset.id,1):satuHafal(b.dataset.id)));on('#kh',()=>pindah(halHafal))}

// ---------- permainan ----------
function halMain(){kepala('Main',beranda);const m=[['w','Urutan Wudhu','Susun langkah wudhu dari awal',wudhu('kaki',K())],['g','Urutan Sholat','Susun gerakan sholat satu rakaat',pose('sujud',K())],['b','Bacaan Apa Ini?','Cocokkan gerakan dengan bacaannya',pose('sedekap',K())],['l','Sambung Bacaan','Lanjutkan potongan yang kamu lihat',lentera(2)]];
 app.innerHTML=`<div class="page"><div class="mn">${m.map(([k,n,s,g])=>`<button data-m="${k}"><span>${g}</span><b>${n}</b><small>${s}</small></button>`).join('')}</div></div>`;
 on('[data-m]',b=>pindah(()=>({w:()=>urutkan('Urutan Wudhu',WUDHU.map(x=>[x.n,wudhu(x.g,K())])),g:()=>urutkan('Urutan Sholat',['takbir','sedekap','rukuk','iktidal','sujud','duduk','akhir','salam'].map(k=>[GERAK[k].n,pose(GERAK[k].g,K())])),b:tebak,l:sambung})[b.dataset.m]()))}
function selesaiMain(sal){const n=sal===0?3:sal<4?2:1;catat('main');rayakan(sal?'Permainan selesai!':'Sempurna, tanpa salah!',sal?`Ada ${sal} yang belum tepat. Main lagi supaya makin ingat.`:'Kamu benar-benar ingat semuanya.',n,()=>pindah(halMain))}
function urutkan(judul,U){let n=0,sal=0;kepala(judul,halMain);app.innerHTML=`<div class="page"><p class="bk" id="tn">Ketuk gambar nomor 1. Apa yang pertama dilakukan?</p><div class="grk urt">${kocok(U.map((_,i)=>i)).map(i=>`<button data-i="${i}"><span class="ur"></span>${U[i][1]}<b>${U[i][0]}</b></button>`).join('')}</div></div>`;
 on('[data-i]',b=>{if(b.classList.contains('ok'))return;if(+b.dataset.i===n){sfx('ok');b.classList.add('ok');b.querySelector('.ur').textContent=++n;if(n===U.length)return setTimeout(()=>selesaiMain(sal),700);$('#tn').textContent=`Setelah “${U[n-1][0]}”, apa berikutnya?`}else{sal++;sfx('no');b.classList.add('gyg');setTimeout(()=>b.classList.remove('gyg'),400)}},null)}
function kuis(judul,Q){let j=0,sal=0;const soal=()=>{const {atas,pl,ok}=Q[j];kepala(judul,halMain);app.innerHTML=`<div class="fok"><p class="no">Soal ${j+1} dari ${Q.length}</p>${atas}<div class="kpg">${pl.map((x,k)=>`<button data-k="${k}">${x}</button>`).join('')}</div></div>`;let kena=0;
 on('[data-k]',x=>{if(+x.dataset.k===ok){sfx('ok');x.classList.add('bnr');document.querySelectorAll('[data-k]').forEach(y=>y.disabled=true);setTimeout(()=>{if(j<Q.length-1){j++;soal()}else selesaiMain(sal)},900)}else{if(!kena++)sal++;sfx('no');x.disabled=true;x.classList.add('slh')}},null)};soal()}
function tebak(){const G=[['takbir','takbir'],['rukuk','rukuk'],['iktidal','iktidal'],['sujud','sujud'],['iftirasy','duduk'],['tawarruk','tasyahud'],['salam','salam']],nm={takbir:'takbiratul ihram',rukuk:'rukuk',iktidal:'iktidal',sujud:'sujud',iftirasy:'duduk di antara dua sujud',tawarruk:'tasyahud akhir',salam:'salam'};
 kuis('Bacaan Apa Ini?',kocok(G).map(([g,id],n)=>{const lain=kocok(G.filter(x=>x[1]!==id)).slice(0,2),pl=kocok([[g,id],...lain]);const awal=i=>isi(i)[0];
  return n%2?{atas:`<div class="besar pt"><p class="ar" lang="ar" dir="rtl">${awal(id)[0]}</p><p class="lt">${awal(id)[1]}…</p></div><p class="aj">Ini dibaca pada gerakan apa?</p>`,pl:pl.map(x=>`<span class="pg">${pose(x[0],K())}</span><span>${nm[x[0]]}</span>`),ok:pl.findIndex(x=>x[1]===id)}
  :{atas:`<div class="gb">${pose(g,K())}</div><p class="aj">Apa yang dibaca saat ${nm[g]}?</p>`,pl:pl.map(x=>pot(awal(x[1]))),ok:pl.findIndex(x=>x[1]===id)}}))}
function sambung(){let k=HAFAL.filter(id=>nyala(id)&&BACAAN[id].p.length>1);if(k.length<3)k=['fatihah','duduk','ortu','rukuk','iktidal','ikhlas'];const semua=kocok(k.flatMap(id=>isi(id).slice(0,-1).map((_,i)=>[id,i]))).slice(0,7);
 kuis('Sambung Bacaan',semua.map(([id,i])=>{const p=isi(id),b=p[i+1],pl=kocok([b,...pengecoh(b,id).filter(x=>x[0]!==p[i][0]),...pengecoh(b,id,4).slice(2)].filter((x,n,a)=>x[0]!==p[i][0]&&a.findIndex(y=>y[0]===x[0])===n).slice(0,3));
 return {atas:`<p class="soft">${BACAAN[id].n}</p><div class="besar pt"><p class="ar" lang="ar" dir="rtl">${p[i][0]}</p><p class="lt">${p[i][1]}</p></div><p class="aj">Apa lanjutannya?</p>`,pl:pl.map(x=>pot(x)),ok:pl.indexOf(b)}}))}

// ---------- stiker ----------
function stiker(){kepala('Stiker',beranda);const buka=Math.min(STIKER.length,Math.floor(S.poin/10))-S.st.length,penuh=S.st.length>=STIKER.length;
 app.innerHTML=`<div class="page"><p class="bk">${penuh?'Semua stiker sudah terkumpul. Masyaallah!':buka>0?`Kamu bisa memilih ${buka} stiker. Ketuk yang kamu suka.`:`Kumpulkan ${10*(S.st.length+1)-S.poin} bintang lagi untuk satu stiker.`}</p><div class="alb">${STIKER.map((e,i)=>`<button data-i="${i}" class="${S.st.includes(i)?'pny':buka>0?'bisa':''}" aria-label="Stiker ${i+1}${S.st.includes(i)?', sudah punya':''}">${e}</button>`).join('')}</div></div>`;
 on('[data-i]',b=>{const i=+b.dataset.i;if(S.st.includes(i))return;if(buka<1)return toast('Bintangnya belum cukup.');S.st.push(i);save();sfx('nyala');stiker()})}

// ---------- Ayah dan Ibu ----------
function gerbang(){const a=12+Math.floor(Math.random()*7),b=6+Math.floor(Math.random()*3);modal(`<h2>Khusus Ayah dan Ibu</h2><p>Berapa ${a} × ${b}?</p><input id="jw" inputmode="numeric" autocomplete="off" aria-label="Jawaban"><div class="row mid"><button class="btn w" id="bt">Batal</button><button class="btn" id="ok">Masuk</button></div>`);const c=()=>+$('#jw').value===a*b?pindah(ortu):toast('Belum tepat.');on('#bt',tutup);on('#ok',c);$('#jw').onkeydown=e=>{if(e.key==='Enter')c()};$('#jw').focus()}
function ortu(){kepala('Ayah dan Ibu',beranda);const sk=(k,n,t)=>`<label class="sw"><span><b>${n}</b><small>${t}</small></span><input type="checkbox" data-c="${k}" ${S[k]?'checked':''}></label>`;
 const hf=HAFAL.filter(id=>H(id).hafal),pr=HAFAL.filter(id=>nyala(id)&&!H(id).hafal);
 app.innerHTML=`<div class="page"><h2>Rekam suara Ayah atau Ibu</h2><p>Anak paling mudah menirukan suara yang ia kenal. Rekam per potongan, dahulukan yang belum bersuara. Rekaman hanya tersimpan di perangkat ini, jadi rekamlah di perangkat yang dipakai anak.</p><div class="rek">${HAFAL.map(id=>{const n=BACAAN[id].p.length,r=BACAAN[id].p.filter((_,i)=>REK.has(id+'-'+i)).length,k=BACAAN[id].p.filter((_,i)=>!sumberSuara(id,i)).length;return `<button data-r="${id}" class="${r===n?'ok':''}"><b>${BACAAN[id].n}</b><small>${k?`${k} dari ${n} belum bersuara`:r===n?'direkam semua':'sudah bersuara'}</small></button>`}).join('')}</div>
 <h2>Kemajuan</h2><p><b>Sudah hafal (${hf.length}):</b> ${hf.map(id=>BACAAN[id].n).join(', ')||'belum ada'}.</p><p><b>Sedang dipelajari (${pr.length}):</b> ${pr.map(id=>BACAAN[id].n).join(', ')||'belum ada'}.</p><p><b>Berlatih dalam 7 hari terakhir:</b> ${[0,1,2,3,4,5,6].filter(n=>S.hist[hari(-n)]).length} hari.</p>
 <h2>Pengaturan</h2>${sk('latin','Tampilkan tulisan latin','Matikan kalau anak sudah lancar membaca huruf Arab.')}${sk('doawudhu','Doa tambahan tiap anggota wudhu','Doa ini dikenal luas, tetapi banyak ulama, termasuk Imam Nawawi, menjelaskan bahwa doa ini tidak berasal dari hadis Nabi. Boleh dimatikan.')}${sk('sayyid','Pakai “sayyidina” pada shalawat','Nyalakan kalau di sekolah atau di rumah diajarkan dengan sayyidina.')}${sk('mesin','Suara perangkat untuk doa','Ucapannya bisa keliru. Dengarkan contohnya dulu sebelum menyalakan. Tidak pernah dipakai untuk ayat Al-Qur’an.')}
 <div class="row"><button class="btn w s" id="cb">🔊 Coba suara perangkat</button><button class="btn w s" id="gt">Ganti tokoh</button></div>
 <h2>Tentang bacaan</h2><p>Arti ditulis dengan bahasa sederhana untuk anak. Kalau ada lafal yang berbeda dengan yang diajarkan guru, ikuti gurunya.</p><details><summary>Sumber setiap bacaan</summary><ul>${Object.values(BACAAN).filter((b,i,a)=>a.findIndex(x=>x.n===b.n)===i).map(b=>`<li><b>${b.n}:</b> ${b.smb}</li>`).join('')}<li>Teks ayat: Tanzil Project (tanzil.net), CC BY 3.0.</li><li>Huruf Arab: Amiri Quran, SIL Open Font License.</li>${[...new Set(Object.values(QARI).map(q=>q.oleh))].map(o=>`<li>Suara ${Object.keys(QARI).filter(id=>QARI[id].oleh===o).map(id=>BACAAN[id].n+(QARI[id].p.every(Boolean)?'':' (sebagian)')).filter((n,i,a)=>a.indexOf(n)===i).join(', ')}: ${o}</li>`).join('')}</ul></details></div>`;
 on('[data-r]',b=>pindah(()=>rekam(b.dataset.r)));document.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{S[c.dataset.c]=c.checked;save()});
 on('#cb',async()=>{stopSuara();if(!await ucap(isi('ortu').map(x=>x[0]).join(' '),false))toast('Perangkat ini tidak punya suara Arab. Bisa diunduh di pengaturan suara perangkat.',4500)});on('#gt',()=>{pilihTokoh()})}
function rekam(id){const p=isi(id);let akt=-1;const tampil=()=>{kepala('Rekam '+BACAAN[id].n,ortu);app.innerHTML=`<div class="page"><p class="bk">Ketuk Rekam, baca potongannya dengan pelan, lalu ketuk Selesai.</p>${p.map((x,i)=>{const r=REK.has(id+'-'+i);return `<div class="rk1 ${akt===i?'akt':''}"><div class="pt"><p class="ar" lang="ar" dir="rtl">${x[0]}</p><p class="lt">${x[1]}</p>${!r&&sumberSuara(id,i)==='qari'?'<p class="soft">Sudah ada suara qari. Rekamanmu akan menggantikannya.</p>':''}</div><div class="row"><button class="btn s ${akt===i?'':'g'}" data-r="${i}" ${akt>=0&&akt!==i?'disabled':''}>${akt===i?'⏹ Selesai':r?'Rekam ulang':'🎙️ Rekam'}</button>${r&&akt<0?`<button class="btn w s" data-d="${i}">▶ Dengar</button><button class="btn w s" data-h="${i}">Hapus</button>`:''}</div></div>`}).join('')}</div>`;
  const y=app.dataset.y;if(y)app.firstElementChild.scrollTop=+y;const jaga=()=>{app.dataset.y=app.firstElementChild.scrollTop};
  on('[data-r]',async b=>{jaga();const i=+b.dataset.r;if(akt===i){const bl=await berhentiRekam();akt=-1;try{await simpanRek(id+'-'+i,bl)}catch(e){toast('Rekaman gagal disimpan. Ruang penyimpanan mungkin penuh.')}tampil()}else{stopSuara();try{await mulaiRekam();akt=i;tampil()}catch(e){toast('Mikrofon belum diizinkan. Buka pengaturan browser untuk mengizinkannya.',4500)}}},null);
  on('[data-d]',b=>{stopSuara();putar(id,+b.dataset.d)},null);on('[data-h]',async b=>{jaga();await hapusRek(id+'-'+b.dataset.h);tampil()})};delete app.dataset.y;tampil()}

muatRek.then(()=>pindah(beranda));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSuara()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
