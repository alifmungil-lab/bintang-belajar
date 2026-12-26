const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),app=$('#app'),LS='bintang-ramadan-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const aman=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const p2=n=>String(n).padStart(2,'0');
// hari: {tanggal:{t:target, h:hasil puasa, a:{agenda:1}}} · main: {tanggal:{permainan:bintang}} · siap: persiapan sebelum Ramadan
const KOSONG=()=>({nama:'',mulai:'2027-02-08',lama:30,geser:0,hari:{},main:{},siap:{},hias:0,kenal:false});
let S=KOSONG();try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
// Mode contoh memakai jam dan catatan tiruan, tidak pernah disimpan
let SIM=null;
function save(){if(SIM)return;try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

// ---------- waktu ----------
const tgl=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const kunci=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const selisih=(a,b)=>Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
const now=()=>SIM?new Date(SIM.t+Date.now()-SIM.d):new Date();
const tglKe=n=>{const d=tgl(S.mulai);d.setDate(d.getDate()+n-1);return d};
const hariKe=(d=now())=>selisih(d,tgl(S.mulai))+1;
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const tulis=d=>`${HR[d.getDay()]}, ${d.getDate()} ${BLN[d.getMonth()]}`;
const mnt=s=>{const [h,m]=s.split(':');return h*60+ +m},jam=m=>`${p2(Math.floor(m/60))}.${p2(m%60)}`;
// Menit tiap waktu pada satu tanggal. Demi aman, imsak dan Subuh tidak pernah dimundurkan, Maghrib tidak pernah dimajukan.
function jadwal(d){const i=Math.max(0,Math.min(JADWAL.length-1,selisih(d,tgl(JADWAL_AWAL)))),o={};WAKTU.forEach((w,k)=>o[w]=mnt(JADWAL[i][k])+(w==='imsak'||w==='subuh'?Math.min(0,S.geser):w==='maghrib'?Math.max(0,S.geser):S.geser));return o}
function keadaan(){const d=now(),n=hariKe(d),m=d.getHours()*60+d.getMinutes(),j=jadwal(d),akhir=n===S.lama;
  let f='siang';if(n>S.lama)f='lebaran';else if(m<j.subuh)f=m<150?'malam':'sahur';else if(m>=j.maghrib)f='malam';else if(m>=j.ashar+60)f='sore';
  return {d,n,m,s:d.getSeconds(),j,f,akhir,pra:n<1,usai:n>S.lama}}
const agendaHari=n=>n===S.lama?AGENDA.map(a=>a.id==='tarawih'?TAKBIR:a):AGENDA;
const cat=k=>S.hari[k]=S.hari[k]||{a:{}};
const lihat=k=>S.hari[k]||{a:{}};
const puasa=h=>!!h&&h!=='istirahat';

// ---------- bintang dan hiasan ----------
function bintang(){let t=0;for(let n=1;n<=S.lama;n++){const h=lihat(kunci(tglKe(n)));t+=Object.keys(h.a).length+(puasa(h.h)?5:0)}for(const k in S.main)for(const g in S.main[k])t+=S.main[k][g];return t}
const nHias=()=>HIASAN.filter(h=>bintang()>=h[0]).length;
const nStiker=()=>{let t=0;for(let n=1;n<=S.lama;n++)if(puasa(lihat(kunci(tglKe(n))).h))t++;return t};
// kembalikan nama hiasan baru, kalau ada
function cekHias(){const n=nHias();const el=$('#bt');if(el)el.textContent=bintang();if(n>S.hias){S.hias=n;save();return HIASAN[n-1][1]}save();return ''}
function hadiahMain(g,n){const k=kunci(now()),m=S.main[k]=S.main[k]||{},lama=m[g]||0;if(n>lama)m[g]=n;const h=cekHias();return (n>lama?`<p class="plus">+${n-lama} bintang</p>`:'<p class="soft">Bintang permainan ini sudah penuh untuk hari ini. Main lagi tetap seru!</p>')+(h?`<p>Hiasan kampung baru: <b>${h}</b></p>`:'')}

// ---------- alat layar ----------
let GEN=0,layar=()=>{},SEBELUM=null;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;tutup();$$('.conf').forEach(c=>c.remove());diam();MUS.sunyi=false;layar=f;f();musGo();app.scrollTop=0}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),3200)}
function confetti(){const e=['⭐','🌙','✨','🏮','🎉'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>$$(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const goyang=b=>{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')};
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Bintang">⭐ <span id="bt">${bintang()}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');pindah(back)};$('#mus').onclick=()=>{sfx('tap');setMusik()}}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div><label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><p class="soft">Di halaman doa musik berhenti sendiri.</p><button class="btn g" id="tt">Selesai</button>`);
   on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- beranda ----------
const DOK=[['ls','🏮','Stiker',()=>kalender()],['jd','🕌','Jadwal',()=>halJadwal()],['tp','💡','Tips',()=>halTips('sahur')],['da','🤲','Doa',()=>halDoa()],['mn','🎮','Main',()=>halMain()],['or','👪','Orang tua',()=>ortu()]];
const dok=()=>`<nav class="dock">${DOK.map(([i,c,n])=>`<button id="${i}"><i>${c}</i>${n}</button>`).join('')}</nav>`;
function hitungMundur(k){const T=(w,j)=>({w,s:j*60-(k.m*60+k.s)});if(k.m<k.j.imsak)return T('menuju imsak',k.j.imsak);if(k.m<k.j.subuh)return T('menuju Subuh',k.j.subuh);if(k.m<k.j.maghrib)return T('menuju berbuka',k.j.maghrib);if(k.m<k.j.isya)return T('menuju Isya',k.j.isya);return null}
const tulisSisa=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),d=s%60;return h?`${h} jam ${m} menit`:m?`${m} menit ${d} detik`:`${d} detik`};
function beranda(){const k=keadaan();if(k.pra)return sebelum(k);if(k.usai)return lebaran(k);
  mood({malam:'malam',sahur:'malam',sore:'sore',siang:'kampung'}[k.f]);kepala('Ramadanku');
  const ky=kunci(k.d),h=cat(ky),A=agendaHari(k.n);
  app.innerHTML=`<div class="langit f-${k.f}">${kampung(k.f,nHias())}<div class="isi"><div class="atas"><div class="harike"><small>${tulis(k.d)}</small><b>Puasa hari ke-${k.n}</b><p id="hm"></p></div><button class="pus" id="ps"></button></div>
   <div class="tali">${[0,1].map(b=>`<div class="brs"><svg class="tl" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q50 22 100 2" fill="none" stroke="#e9d9a8" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>${A.slice(b*5,b*5+5).map((a,i)=>`<button class="ltr" data-i="${a.id}" style="--t:${[2,9,12,9,2][i]}px"></button>`).join('')}</div>`).join('')}</div></div>${dok()}</div>`;
  const bisa=a=>!a.w||k.m>=k.j[a.w]||h.a[a.id],pas=a=>a.jam?`${a.pre}${jam(k.j[a.jam])}`:a.ket||(bisa(a)?'sudah waktunya':`mulai ${jam(k.j[a.w])}`);
  const gbr=()=>{$$('.ltr').forEach(b=>{const a=A.find(x=>x.id===b.dataset.i),y=!!h.a[a.id];b.innerHTML=`${lentera(a.c,y,a.ic)}<span class="nm"><b>${a.n}</b><small>${y?'Menyala':pas(a)}</small></span>`;b.classList.toggle('nyala',y);b.classList.toggle('tunggu',!bisa(a));b.setAttribute('aria-pressed',y)});tombolPuasa()};
  const nyala=a=>{h.a[a.id]=1;sfx('nyala');const x=cekHias();gbr();const semua=A.every(q=>h.a[q.id]);if(semua){sfx('menang');confetti()}if(x){$('.kpg').outerHTML=kampung(k.f,nHias());toast('Hiasan kampung baru: '+x)}else if(semua)toast('Semua lentera hari ini menyala. Masyaallah!')};
  function tombolPuasa(){const b=$('#ps');if(h.h){const [ic,n]=HASIL[h.h];b.className='pus sudah';b.innerHTML=puasa(h.h)?`<span class="ic">${stiker(k.n-1,h.h==='penuh')}</span><span><b>Stiker hari ini</b><small>${n}</small></span>`:`<span class="em">${ic}</span><span><b>Istirahat dulu</b><small>Semoga lekas segar</small></span>`}
    else if(h.t){const p=PUASA[h.t],sd=k.m>=k.j[p.w];b.className='pus'+(sd?' siap':'');b.innerHTML=`<span class="em">${sd?'🎁':p.ic}</span><span><b>${sd?'Ambil stikermu!':p.n}</b><small>${sd?'Kamu sampai di tujuan':'Target jam '+jam(k.j[p.w])}</small></span>`}
    else{b.className='pus ajak';b.innerHTML='<span class="em">🌙</span><span><b>Puasaku hari ini</b><small>Pilih targetmu</small></span>'}}
  on('.ltr',b=>{const a=A.find(x=>x.id===b.dataset.i);if(h.a[a.id]){delete h.a[a.id];sfx('padam');cekHias();return gbr()}
    if(!bisa(a)){goyang(b);return toast(`${a.n} mulai jam ${jam(k.j[a.w])}. Sabar, ya!`)}
    if(a.id==='sahur'||a.id==='buka'){const d=DOA.find(x=>x.id===(a.id==='sahur'?'niat':'buka1'));sunyi(true);modal(`<h2>${a.id==='sahur'?'Sudah sahur dan berniat?':'Waktunya berbuka!'}</h2>${kartuDoa(d)}<div class="row mid"><button class="btn w" id="nt">Nanti</button><button class="btn g" id="ya">Sudah, nyalakan</button></div>`,'lebar');on('#nt',()=>{tutup();sunyi(false)});on('#ya',()=>{tutup();sunyi(false);nyala(a)});return}
    if(a.id==='baik'){const t=KEBAIKAN[(k.n-1)%30];modal(`<div class="besar">💛</div><h2>Misi kebaikan hari ini</h2><p class="pesan">${t}</p><div class="row mid"><button class="btn w" id="dg">🔊 Bacakan</button><button class="btn w" id="nt">Nanti</button><button class="btn g" id="ya">Sudah kulakukan</button></div>`);on('#dg',()=>baca(t));on('#nt',tutup);on('#ya',()=>{tutup();nyala(a)});return}
    nyala(a)});
  on('#ps',()=>pilihPuasa(k,ky));DOK.forEach(([i,,,f])=>on('#'+i,()=>pindah(f)));
  const detak=()=>{const q=keadaan();if(q.n!==k.n||q.f!==k.f||(q.m!==k.m&&Object.values(q.j).includes(q.m))){if($('#modal').hidden){const mg=k.m<k.j.maghrib&&q.m>=q.j.maghrib&&q.n===k.n;pindah(beranda);if(mg)tibaBuka();return}}
    const c=hitungMundur(q),e=$('#hm');if(!e)return;e.innerHTML=c?`<strong>${tulisSisa(c.s)}</strong> ${c.w}`:q.akhir?'Selamat malam takbiran!':'Istirahat yang cukup, ya. Besok kita sahur.';nanti(detak,1000)};
  detak();gbr();if(!S.kenal&&!SIM)kenalan()}
const sunyi=v=>{MUS.sunyi=v;musGo()};
function tibaBuka(){sunyi(true);sfx('bedug');modal(`<div class="besar">🥤</div><h2>Alhamdulillah, waktunya berbuka!</h2>${kartuDoa(DOA[1])}<button class="btn g" id="ya">Selamat berbuka</button>`,'lebar');on('#ya',()=>{tutup();sunyi(false)})}
function kenalan(){modal(`<div class="besar">🌙</div><h2>Assalamu’alaikum!</h2><p>Setiap hari di bulan Ramadan ada sepuluh lentera. Nyalakan satu demi satu setelah kamu melakukannya.</p><p>Belajar puasa boleh pelan-pelan. Setiap hari puasamu mendapat satu stiker.</p><label class="lbl">Namamu<input id="nm" class="inp" maxlength="16" autocomplete="off" value="${aman(S.nama)}"></label><button class="btn g" id="ya">Mulai</button>`);on('#ya',()=>{S.nama=$('#nm').value.trim();S.kenal=true;save();tutup()})}

// ---------- puasa hari ini ----------
const daftarTanda=()=>`<ul class="tanda">${TANDA.map(t=>`<li>${t}</li>`).join('')}</ul>`;
function badanku(selesai){modal(`<div class="besar">🤗</div><h2>Bilang kepada Ayah, Ibu, atau orang dewasa sekarang</h2><p>Kalau kamu merasa salah satu ini, <b>kamu boleh berbuka sekarang</b>:</p>${daftarTanda()}<p>Duduk di tempat teduh dan minum. Berbuka karena sakit bukan kegagalan. Allah menghendaki kemudahan bagimu.</p><div class="row mid"><button class="btn w" id="dg">🔊 Bacakan</button><button class="btn g" id="ya">Aku mengerti</button></div>`,'lebar');
  on('#dg',()=>baca('Bilang kepada Ayah, Ibu, atau orang dewasa sekarang. Kalau kamu lemas sekali, pusing, pucat, berkeringat dingin, atau mual, kamu boleh berbuka sekarang. Duduk di tempat teduh dan minum. Berbuka karena sakit bukan kegagalan.'));on('#ya',()=>{diam();tutup();if(selesai)selesai()})}
function pilihPuasa(k,ky){const h=cat(ky),beri=v=>{h.h=v;tutup();save();puasa(v)?bukaStiker(k.n,()=>pindah(beranda)):(pindah(beranda),toast('Istirahat yang cukup. Lentera lain masih bisa menyala.'))};
  if(h.h){if(puasa(h.h))return bukaStiker(k.n,tutup,1);return pilihTarget()}
  if(h.t&&k.m>=k.j[PUASA[h.t].w])return beri(h.t);
  function pilihTarget(){modal(`<h2>Hari ini mau belajar puasa sampai kapan?</h2><p>Bicarakan dulu dengan Ayah atau Ibu. Semua pilihan mendapat stiker.</p><div class="opsi">${Object.entries(PUASA).map(([i,p])=>`<button data-t="${i}"><span>${p.ic}</span><b>${p.n}</b><small>${p.s}, jam ${jam(k.j[p.w])}</small></button>`).join('')}</div><div class="row mid"><button class="btn w s" id="ist">🛌 Hari ini istirahat dulu</button><button class="btn w s" id="ttp">Tutup</button></div>`,'lebar');
    on('[data-t]',b=>{h.t=b.dataset.t;delete h.h;save();tutup();pindah(beranda);if(k.m>=k.j[PUASA[h.t].w])toast('Waktunya sudah lewat. Ketuk lagi untuk mengambil stiker.');else toast('Bismillah! Semoga lancar.')});on('#ist',()=>beri('istirahat'));on('#ttp',tutup)}
  if(!h.t)return pilihTarget();const p=PUASA[h.t];
  modal(`<div class="besar">${p.ic}</div><h2>Targetmu ${p.n.toLowerCase().replace(/dzuhur|ashar|maghrib/,c=>c[0].toUpperCase()+c.slice(1))}</h2><p>Stiker bisa diambil jam <b>${jam(k.j[p.w])}</b>. Kamu hebat sudah mencoba!</p><div class="tumpuk"><button class="btn r" id="bd">🤒 Badanku tidak enak</button><button class="btn w" id="aw">🥤 Aku sudah berbuka lebih awal</button><button class="btn w" id="gt">Ganti target</button><button class="btn g" id="lj">Lanjut puasa</button></div>`);
  on('#lj',tutup);on('#gt',pilihTarget);on('#aw',()=>beri('sebagian'));on('#bd',()=>badanku())}
function bukaStiker(n,lanjut,lama){const h=lihat(kunci(tglKe(n))),x=lama?'':cekHias();if(!lama){sfx('stiker');confetti()}modal(`<div class="stk ${lama?'':'pop'}">${stiker(n-1,h.h==='penuh')}</div><h2>${STIKER[n-1][1]}</h2><p>Hari ke-${n}. ${HASIL[h.h][1]}.</p>${lama?'':`<p class="plus">+5 bintang</p>`}${x?`<p>Hiasan kampung baru: <b>${x}</b></p>`:''}<button class="btn g" id="ya">${lama?'Tutup':'Alhamdulillah!'}</button>`);on('#ya',lanjut)}

// ---------- sebelum Ramadan ----------
function sebelum(k){const sisa=1-k.n,gelap=k.m<300||k.m>=1100;mood(gelap?'malam':'kampung');kepala('Ramadanku');
  app.innerHTML=`<div class="langit f-${gelap?'malam':'siang'}">${kampung(gelap?'malam':'siang',nHias())}<div class="isi pra"><div class="kartu hitung"><small>${sisa===1?'Nanti malam tarawih pertama!':'Ramadan dimulai'}</small><b>${sisa}</b><span>hari lagi</span><p>Perkiraan puasa pertama: ${tulis(tglKe(1))} ${tglKe(1).getFullYear()}</p></div>
   <div class="kartu siapan"><h2>Ayo bersiap${S.nama?', '+aman(S.nama):''}!</h2>${SIAPAN.map((t,i)=>`<button data-s="${i}" class="${S.siap[i]?'ok':''}" aria-pressed="${!!S.siap[i]}"><i>${S.siap[i]?'✓':''}</i>${t}</button>`).join('')}</div></div>${dok()}</div>`;
  on('[data-s]',b=>{const i=b.dataset.s;S.siap[i]?delete S.siap[i]:S.siap[i]=1;save();const y=!!S.siap[i];b.classList.toggle('ok',y);b.setAttribute('aria-pressed',y);b.firstChild.textContent=y?'✓':'';if(y)sfx('nyala');if(SIAPAN.every((_,q)=>S.siap[q])){confetti();toast('Kamu sudah siap menyambut Ramadan!')}});
  DOK.forEach(([i,,,f])=>on('#'+i,()=>pindah(f)));if(!S.kenal&&!SIM)kenalan()}

// ---------- Idulfitri ----------
function rekap(){const r={penuh:0,belajar:0,istirahat:0,sholat:0,mengaji:0,baik:0,tarawih:0};for(let n=1;n<=S.lama;n++){const h=lihat(kunci(tglKe(n)));if(h.h==='penuh')r.penuh++;else if(puasa(h.h))r.belajar++;else if(h.h)r.istirahat++;SHOLAT.forEach(s=>r.sholat+=h.a[s]?1:0);['mengaji','baik','tarawih'].forEach(s=>r[s]+=h.a[s]&&!(s==='tarawih'&&n===S.lama)?1:0)}return r}
function lebaran(){mood('lebaran');kepala('Ramadanku');const r=rekap();
  app.innerHTML=`<div class="langit f-lebaran">${kampung('lebaran',nHias())}<div class="isi pra"><div class="kartu piagam"><small>Piagam Ramadan 1448 H</small><h2>Selamat Idulfitri${S.nama?', '+aman(S.nama):''}!</h2><p>Terima kasih sudah belajar sabar, rajin, dan berbagi. Mohon maaf lahir dan batin.</p><div class="angka">${[[nStiker(),'hari berpuasa'],[r.sholat,'sholat dicatat'],[r.mengaji,'kali mengaji'],[r.baik,'kebaikan']].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')}</div><button class="btn y" id="ry">🎉 Rayakan</button></div></div>${dok()}</div>`;
  on('#ry',()=>{sfx('menang');confetti()});DOK.forEach(([i,,,f])=>on('#'+i,()=>pindah(f)))}

// ---------- stiker 30 hari ----------
function kalender(){const k=keadaan();mood('malam');kepala('Stiker Ramadan',beranda);const r=rekap();
  app.innerHTML=`<div class="page mlm"><div class="ring"><b>${nStiker()}</b> stiker terkumpul<span>Ketuk hari yang sudah lewat untuk mengisi yang belum dicatat.</span></div><div class="kal">${ulang(S.lama,i=>{const n=i+1,d=tglKe(n),h=lihat(kunci(d)),nt=n>k.n,ini=n===k.n,j=Object.keys(h.a).length;
   return `<button data-n="${n}" class="${nt?'nt':''} ${ini?'ini':''}" aria-label="Hari ke-${n}"><small>${d.getDate()} ${BLN[d.getMonth()].slice(0,3)}</small><span class="st">${puasa(h.h)?stiker(i,h.h==='penuh'):h.h?'<i>🛌</i>':`<b>${n}</b>`}</span><small>${nt?'':j+'/10 🏮'}</small></button>`})}</div><p class="soft tgh">Stiker emas untuk puasa sampai Maghrib. Semua stiker sama berharganya.</p></div>`;
  on('[data-n]',b=>{const n=+b.dataset.n;if(n>k.n)return toast(k.pra?'Stiker dibuka mulai hari pertama Ramadan.':'Hari itu belum tiba.');isiHari(n)})}
function isiHari(n){const k=keadaan(),ky=kunci(tglKe(n)),h=JSON.parse(JSON.stringify(lihat(ky))),dulu=h.h,ini=n===k.n,A=agendaHari(n),boleh=a=>!ini||!a.w||k.m>=k.j[a.w]||h.a[a.id];
  const bolehH=v=>!ini||v==='istirahat'||v==='sebagian'||k.m>=k.j[PUASA[v].w];
  const isi=()=>{const y=$('#modal').scrollTop;modal(`<h2>Hari ke-${n}</h2><p class="soft">${tulis(tglKe(n))}</p>${puasa(h.h)?`<div class="stk kc">${stiker(n-1,h.h==='penuh')}</div>`:''}<h3>Puasaku</h3><div class="tabs mid">${Object.entries(HASIL).map(([i,[c,t]])=>`<button data-h="${i}" class="${h.h===i?'on':''}" ${bolehH(i)?'':'disabled'}>${c} ${t.replace('Puasa ','').replace(', tidak puasa','').replace(/^./,x=>x.toUpperCase())}</button>`).join('')}</div><h3>Lentera</h3><div class="tabs mid">${A.map(a=>`<button data-a="${a.id}" class="${h.a[a.id]?'on':''}" ${boleh(a)?'':'disabled'}>${a.ic} ${a.n}</button>`).join('')}</div><div class="row mid"><button class="btn w" id="bt2">Batal</button><button class="btn g" id="ya">Simpan</button></div>`,'lebar');$('#modal').scrollTop=y;
   on('[data-h]',b=>{h.h=h.h===b.dataset.h?undefined:b.dataset.h;isi()});on('[data-a]',b=>{const a=b.dataset.a;h.a[a]?delete h.a[a]:h.a[a]=1;isi()});on('#bt2',tutup);
   on('#ya',()=>{if(!h.h){delete h.h;if(ini&&dulu)delete h.t}S.hari[ky]=h;const x=cekHias();if(puasa(h.h)&&!puasa(dulu)){sfx('stiker');confetti()}pindah(kalender);if(x)toast('Hiasan kampung baru: '+x)})};isi()}

// ---------- jadwal ----------
function halJadwal(){const k=keadaan();mood('sore');kepala('Jadwal Ramadan',beranda);const dlm=!k.pra&&!k.usai,d=dlm?k.d:tglKe(k.pra?1:S.lama),j=jadwal(d),lalu=w=>dlm&&k.m>=j[w],brk=dlm?WAKTU.find(w=>k.m<j[w]):null;
  app.innerHTML=`<div class="page"><h2>${dlm?'Hari ini':k.pra?'Hari pertama':'Hari terakhir'}, ${tulis(d)}</h2><div class="wkt">${WAKTU.map(w=>`<div class="${w===brk?'now':lalu(w)?'lalu':''}"><small>${NWAKTU[w]}</small><b>${jam(j[w])}</b>${w===brk?'<span>berikutnya</span>':''}</div>`).join('')}</div>
   <p class="soft">Untuk Kota Jakarta dan sekitarnya, WIB. Kalau adzan di masjid dekat rumah berbeda, ikuti masjid.</p>
   <div class="tbw"><table><thead><tr><th>Hari</th><th>Tanggal</th>${WAKTU.map(w=>`<th>${NWAKTU[w]}</th>`).join('')}</tr></thead><tbody>${ulang(S.lama,i=>{const t=tglKe(i+1),q=jadwal(t);return `<tr class="${i+1===k.n?'ini':''}"><th>${i+1}</th><td>${HR[t.getDay()].slice(0,3)}, ${t.getDate()} ${BLN[t.getMonth()].slice(0,3)}</td>${WAKTU.map(w=>`<td class="${w==='maghrib'||w==='imsak'?'tb':''}">${jam(q[w])}</td>`).join('')}</tr>`})}</tbody></table></div></div>`}

// ---------- tips ----------
function halTips(b){mood('kampung');kepala('Tips Puasa',beranda);const T=TIPS[b];
  app.innerHTML=`<div class="page"><button class="bhy" id="bd"><span>🤒</span><span><b>Badanku tidak enak</b>Ketuk kalau kamu lemas, pusing, atau mual</span></button><div class="tabs">${Object.entries(TIPS).map(([i,t])=>`<button data-b="${i}" class="${i===b?'on':''}">${t.ic} ${t.n}</button>`).join('')}</div><div class="tips">${T.l.map(([c,j,t],i)=>`<article><span class="em">${c}</span><h3>${j}</h3><p>${t}</p><button class="dgr" data-d="${i}" aria-label="Bacakan ${j}">🔊</button></article>`).join('')}</div></div>`;
  on('[data-b]',x=>pindah(()=>halTips(x.dataset.b)));on('[data-d]',x=>{const [,j,t]=T.l[x.dataset.d];baca(j+'. '+t)});on('#bd',()=>badanku())}

// ---------- doa ----------
const kartuDoa=d=>`<div class="doa"><p class="ar" lang="ar" dir="rtl">${d.p.map(x=>x[0]).join(' ')}</p><p class="lt">${d.p.map(x=>x[1]).join(' ')}</p><p class="arti">“${d.p.map(x=>x[2]).join(d.id==='niat'||d.id==='buka2'?' ':', ').replace(/tetap, insya/,'tetap, insya')}.”</p></div>`;
function halDoa(){sunyi(true);kepala('Doa Ramadan',beranda);
  app.innerHTML=`<div class="page"><p class="soft">Bacalah bersama Ayah, Ibu, atau guru mengaji supaya pengucapannya tepat.</p><div class="doas">${DOA.map(d=>`<article><h2>${d.ic} ${d.n}</h2><p>${d.k}</p>${kartuDoa(d)}<small>${d.s}</small><button class="btn g s" data-d="${d.id}">🧩 Susun doa ini</button></article>`).join('')}</div></div>`;on('[data-d]',b=>pindah(()=>susun(b.dataset.d,halDoa)))}
function susun(id,balik){sunyi(true);const d=DOA.find(x=>x.id===id);kepala('Susun Doa',balik);let n=0,sal=0;const L=acak(d.p.map((x,i)=>({x,i})));if(L.every((x,i)=>x.i===i))L.reverse();
  app.innerHTML=`<div class="page ssn"><h2>${d.n}</h2><p class="soft" id="kt">Ketuk potongan yang dibaca paling awal.</p><div class="hsl" dir="rtl">${d.p.map((_,i)=>`<span data-k="${i}">${i+1}</span>`).join('')}</div><div class="ptg">${L.map(o=>`<button data-i="${o.i}"><span class="ar" lang="ar" dir="rtl">${o.x[0]}</span><small>${o.x[1]}</small></button>`).join('')}</div></div>`;
  $$('.ptg button').forEach(b=>b.onclick=()=>{if(b.disabled)return;if(+b.dataset.i!==n){sal++;sfx('no');goyang(b);$('#kt').textContent=`Belum. Cari yang artinya “${d.p[n][2]}”: ${d.p[n][1].slice(0,4)}…`;return}
    b.disabled=true;b.classList.add('ok');sfx('ok');const e=$(`[data-k="${n}"]`);e.innerHTML=`<span class="ar" lang="ar">${d.p[n][0]}</span>`;e.classList.add('isi2');n++;$('#kt').textContent=n<d.p.length?'Betul! Lalu apa lanjutannya?':'Doanya lengkap!';
    if(n===d.p.length)nanti(()=>{sfx('menang');confetti();modal(`<h2>Doanya sudah tersusun!</h2>${kartuDoa(d)}${hadiahMain('susun',sal<2?3:2)}<div class="row mid"><button class="btn w" id="lg">Ulangi</button><button class="btn g" id="ya">Selesai</button></div>`,'lebar');on('#lg',()=>pindah(()=>susun(id,balik)));on('#ya',()=>pindah(balik))},700)})}

// ---------- permainan ----------
function halMain(){mood('main');kepala('Main Sambil Menunggu',beranda);const m=S.main[kunci(now())]||{},B=n=>`<span class="stars"><b>${'★'.repeat(n)}</b>${'★'.repeat(3-n)}</span>`;
  const G4=[['kuis','🌙','Kuis Ramadan','Tiga soal setiap hari'],['batal','⚖️','Batal atau Tidak?','Pilih jawabanmu untuk enam kejadian'],['piring','🍽️','Piring Sahur','Isi piring yang membuatmu kuat'],['susun','🧩','Susun Doa','Urutkan potongan doanya']];
  app.innerHTML=`<div class="page"><p class="soft">Setiap permainan memberi paling banyak 3 bintang sehari.</p><div class="mains">${G4.map(([i,c,n,t])=>`<button data-g="${i}"><span class="em">${c}</span><b>${n}</b><small>${t}</small>${B(m[i]||0)}</button>`).join('')}</div><h3>Hiasan kampung</h3><p class="soft">Bintangmu menghias kampung di halaman depan.</p><div class="hiasan">${HIASAN.map(([b,n])=>`<div class="${bintang()>=b?'ok':''}"><b>${bintang()>=b?'✓':'⭐ '+b}</b>${n}</div>`).join('')}</div></div>`;
  on('[data-g]',b=>pindah(()=>({kuis,batal,piring,susun:()=>susun(pick(DOA).id,halMain)})[b.dataset.g]()))}
const selesaiMain=(jd,ket,g,n,ulangi)=>{sfx('menang');confetti();modal(`<div class="stars bs"><b>${'★'.repeat(n)}</b>${'★'.repeat(3-n)}</div><h2>${jd}</h2><p>${ket}</p>${hadiahMain(g,n)}<div class="row mid"><button class="btn w" id="lg">Main lagi</button><button class="btn g" id="ya">Selesai</button></div>`);on('#lg',()=>pindah(ulangi));on('#ya',()=>pindah(halMain))};
function kuis(lagi){mood('main');kepala('Kuis Ramadan',halMain);const a=selisih(now(),new Date(2027,0,1)),b=((a*3)%30+30)%30,Q=lagi?acak(KUIS).slice(0,3):[0,1,2].map(i=>KUIS[(b+i)%30]);let i=0,bn=0;
  const soal=()=>{const q=Q[i],O=acak(q[1].map((t,x)=>({t,x})));let sal=0,ok=false;app.innerHTML=`<div class="page kz"><div class="titik">${ulang(3,x=>`<i class="${x<i?'on':x===i?'now':''}"></i>`)}</div><h2>${q[0]}</h2><button class="btn w s" id="dg">🔊 Bacakan</button><div class="opt">${O.map(o=>`<button data-x="${o.x}">${o.t}</button>`).join('')}</div><div class="ket" id="kt" hidden></div></div>`;
   on('#dg',()=>baca(q[0]+' '+O.map(o=>o.t).join('. ')));
   $$('.opt button').forEach(e=>e.onclick=()=>{if(ok||e.disabled)return;if(e.dataset.x==='0'){ok=true;e.classList.add('ok');sfx('ok');if(!sal)bn++;const t=$('#kt');t.hidden=false;t.innerHTML=`<p>${q[2]}</p><button class="btn g" id="lj">${i<2?'Lanjut':'Selesai'}</button>`;t.scrollIntoView({block:'nearest'});on('#lj',()=>{diam();if(++i<3)soal();else selesaiMain('Kuis selesai!',`Kamu menjawab ${bn} soal pada percobaan pertama.`,'kuis',Math.max(1,bn),()=>kuis(1))})}
     else{sal++;e.disabled=true;e.classList.add('bad');sfx('no');goyang(e)}})};soal()}
function batal(){mood('main');kepala('Batal atau Tidak?',halMain);const Q=acak([...acak(BATAL.filter(b=>b[2])).slice(0,2),...acak(BATAL.filter(b=>!b[2])).slice(0,4)]);let i=0,bn=0;
  const soal=()=>{const [c,t,y,p]=Q[i];app.innerHTML=`<div class="page kz btl"><div class="titik">${ulang(6,x=>`<i class="${x<i?'on':x===i?'now':''}"></i>`)}</div><div class="adg"><span>${c}</span></div><h2>${t}</h2><div class="dua"><button class="btn r" data-y="1">Batal</button><button class="btn g" data-y="0">Tidak batal</button></div><div class="ket" id="kt" hidden></div></div>`;
   $$('[data-y]').forEach(b=>b.onclick=()=>{if($('.dua').hidden)return;const ok=+b.dataset.y===y;if(ok)bn++;sfx(ok?'ok':'no');$('.dua').hidden=true;const k=$('#kt');k.hidden=false;k.innerHTML=`<p><b>${ok?'Betul!':'Hampir!'} ${y?'Ini membatalkan puasa.':'Ini tidak membatalkan puasa.'}</b></p><p>${p}</p><button class="btn g" id="lj">${i<5?'Lanjut':'Selesai'}</button>`;on('#lj',()=>{if(++i<6)soal();else selesaiMain('Kamu makin paham!',`${bn} dari 6 jawabanmu betul.`,'batal',bn>5?3:bn>3?2:1,batal)})})};soal()}
function piring(){mood('main');kepala('Piring Sahur',halMain);const isi={};let sal=0;const jn=Object.keys(PIRING),W=acak([...jn.flatMap(j=>acak(MAKANAN.filter(m=>m[2]===j)).slice(0,j==='air'?1:2)),...acak(MAKANAN.filter(m=>!m[2])).slice(0,3)]);
  app.innerHTML=`<div class="page prg"><div><h2>Isi piring sahurmu</h2><p class="soft" id="kt">Pilih karbohidrat, lauk, sayur, buah, dan air putih.</p><div class="pir">${jn.map(j=>`<div data-j="${j}"><span></span><small>${PIRING[j][0]}</small></div>`).join('')}</div></div><div class="mkn">${W.map((m,i)=>`<button data-m="${i}"><span>${m[0]}</span>${m[1]}</button>`).join('')}</div></div>`;
  $$('[data-m]').forEach(b=>b.onclick=()=>{const m=W[b.dataset.m],t=$('#kt');if(b.disabled)return;if(!m[2]){sal++;sfx('no');goyang(b);b.disabled=true;t.textContent=m[3];return}
    if(isi[m[2]]){sfx('no');t.textContent=`${PIRING[m[2]][0]} sudah ada di piringmu. Pilih yang belum ada.`;return}isi[m[2]]=m;sfx('ok');b.disabled=true;b.classList.add('ok');const e=$(`[data-j="${m[2]}"]`);e.firstChild.textContent=m[0];e.classList.add('ada');const kr=jn.filter(j=>!isi[j]);t.textContent=kr.length?`Bagus! Masih perlu ${kr.map(j=>PIRING[j][0].toLowerCase()).join(', ')}.`:'Piringmu lengkap!';
    if(!kr.length)nanti(()=>selesaiMain('Sahurmu lengkap!',`${jn.map(j=>isi[j][1]).join(', ')}. Tenaganya bertahan lebih lama.`,'piring',sal?2:3,piring),700)})}

// ---------- orang tua ----------
function ortu(){mood('kampung');kepala('Halaman Orang Tua',beranda);const k=keadaan(),r=rekap(),ak=tglKe(S.lama+1);
  app.innerHTML=`<div class="page or"><section><h2>Tanggal Ramadan</h2><p>Kalender pemerintah dan Muhammadiyah sama-sama memperkirakan puasa mulai 8 Februari 2027. Ubah di sini kalau sidang isbat menetapkan tanggal lain.</p><div class="tabs">${['2027-02-08','2027-02-09'].map(t=>`<button data-m="${t}" class="${S.mulai===t?'on':''}">Mulai ${tulis(tgl(t))}</button>`).join('')}</div><div class="tabs">${[29,30].map(t=>`<button data-l="${t}" class="${S.lama===t?'on':''}">${t} hari</button>`).join('')}</div><p>Idulfitri di aplikasi ini: <b>${tulis(ak)} ${ak.getFullYear()}</b>. Muhammadiyah menetapkan 9 Maret (29 hari), kalender pemerintah memperkirakan 10 Maret (30 hari).</p></section>
  <section><h2>Coba contoh hari puasa</h2><p>Lihat tampilan saat Ramadan dengan catatan tiruan. Catatan asli tidak berubah.</p><button class="btn y" id="sim">▶️ Buka contoh</button></section>
  <section><h2>Rekap</h2><div class="angka">${[[r.penuh,'puasa sampai Maghrib'],[r.belajar,'puasa sebagian hari'],[r.istirahat,'hari istirahat'],[r.sholat,'sholat wajib'],[r.tarawih,'tarawih'],[r.mengaji,'mengaji'],[r.baik,'kebaikan'],[bintang(),'bintang']].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')}</div><p class="soft">Kalau iPad tidak dibuka setiap hari, isi hari yang terlewat dari halaman Stiker.</p></section>
  <section><h2>Panduan puasa untuk anak 7 sampai 10 tahun</h2><ul><li>Anak belum wajib berpuasa. Mulai dari sahur sampai sekitar Dzuhur, lalu perpanjang bertahap sampai Maghrib.</li><li>Puasa boleh berselang hari. Kesiapan setiap anak berbeda, jangan memaksa atau membandingkan.</li><li>Kebutuhan air anak usia sekolah sekitar 1 sampai 2 liter sehari. Bagi rata saat berbuka, makan malam, sebelum tidur, dan sahur.</li><li>Anak tetap perlu tidur 8 sampai 9 jam. Majukan jam tidur dan beri waktu tidur siang.</li></ul>
   <div class="awas"><b>Hentikan puasa segera kalau anak sangat lemas, pucat, berkeringat, tangan dan kakinya dingin, mual, pusing, atau pingsan.</b><p>Kalau anak sadar, beri 1 sendok teh gula dalam seperempat gelas air, lalu air putih. Kalau tidak sadar, jangan beri minum dan segera bawa ke fasilitas kesehatan.</p></div><p>Bicarakan dulu dengan dokter kalau anak sedang sakit, kurang gizi, punya penyakit tertentu seperti diabetes, atau minum obat terjadwal.</p></section>
  <section><h2>Pengaturan</h2><label class="lbl">Nama anak<input id="nm" class="inp" maxlength="16" autocomplete="off" value="${aman(S.nama)}"></label><div class="lbl">Geser semua jadwal<div class="tabs"><button id="gm" aria-label="Kurangi satu menit">−</button><b id="gs">${S.geser} menit</b><button id="gp" aria-label="Tambah satu menit">+</button></div></div><p class="soft">Jadwal dibuat untuk Kota Jakarta. Geser hanya kalau jadwal masjid di dekat rumah berbeda beberapa menit. Demi aman, imsak tidak pernah dimundurkan dan Maghrib tidak pernah dimajukan.</p></section>
  <section><h2>Sumber</h2><ul class="smb">${SUMBER.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul><p class="soft">Aplikasi memakai lafal niat “Ramadhana”. Sebagian ulama membaca “Ramadhani”. Ikuti yang diajarkan guru mengaji anak. Jumlah rakaat tarawih mengikuti masjid atau kebiasaan keluarga.</p></section>
  <section><button class="btn w" id="rs">Hapus semua catatan</button></section></div>`;
  const ub=(f)=>{f();save();const y=app.firstChild.scrollTop;ortu();app.firstChild.scrollTop=y};
  on('[data-m]',b=>ub(()=>S.mulai=b.dataset.m));on('[data-l]',b=>ub(()=>S.lama=+b.dataset.l));on('#gm',()=>ub(()=>S.geser=Math.max(-5,S.geser-1)));on('#gp',()=>ub(()=>S.geser=Math.min(5,S.geser+1)));
  $('#nm').oninput=e=>{S.nama=e.target.value.trim();save()};on('#sim',()=>SIM?toast('Contoh sedang berjalan.'):mulaiSim());
  on('#rs',()=>{if(SIM)return toast('Tutup contoh dulu.');modal('<h2>Hapus semua catatan?</h2><p>Stiker, lentera, dan bintang di aplikasi ini akan hilang selamanya.</p><div class="row mid"><button class="btn r" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{S=KOSONG();try{localStorage.removeItem(LS)}catch(e){}pindah(beranda)})})}

// ---------- contoh ----------
const JSIM=[['Sahur',5,'04:05'],['Siang',5,'10:30'],['Sore',5,'17:10'],['Berbuka',5,'maghrib'],['Malam',5,'19:45'],['Lebaran',0,'07:30']];
function mulaiSim(){SEBELUM=S;S={...KOSONG(),nama:S.nama,mulai:S.mulai,lama:S.lama,geser:S.geser,kenal:true};
  ['dzuhur','ashar','istirahat','penuh'].forEach((h,i)=>{const a={};AGENDA.slice(0,h==='istirahat'?6:8+i%3).forEach(x=>a[x.id]=1);S.hari[kunci(tglKe(i+1))]={t:h,h,a}});S.hias=nHias();
  SIM={t:0,d:Date.now(),i:1};bilahSim();lompat(1)}
// lentera yang sudah menyala di contoh mengikuti jam yang dipilih
function lompat(i){const [,n,j]=JSIM[i],nyl=[0,3,5,6,9,10][i],d=tglKe(n||S.lama+1),[h,m]=j.split(':').map(Number);j==='maghrib'?d.setHours(0,jadwal(d).maghrib,-10):d.setHours(h,m,0);SIM.t=+d;SIM.d=Date.now();SIM.i=i;if(n){const a={};AGENDA.slice(0,nyl).forEach(x=>a[x.id]=1);S.hari[kunci(tglKe(n))]={...(i?{t:'penuh'}:{}),a};S.hias=nHias()}bilahSim();pindah(beranda)}
function bilahSim(){const b=$('#sim2');b.hidden=!SIM;if(!SIM)return b.innerHTML='';b.innerHTML=`<b>Contoh</b>${JSIM.map(([n],i)=>`<button data-j="${i}" class="${SIM.i===i?'on':''}">${n}</button>`).join('')}<button id="tutupsim">✕ Tutup contoh</button>`;on('[data-j]',e=>lompat(+e.dataset.j));on('#tutupsim',()=>{SIM=null;S=SEBELUM;bilahSim();pindah(beranda)})}

document.addEventListener('visibilitychange',()=>{if(!document.hidden&&layar===beranda&&$('#modal').hidden)pindah(beranda)});
pindah(beranda);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
