// Latihan hafalan: Tirukan (dengar lalu tirukan), Hafalkan (kata ditutup sedikit demi sedikit), dan Setoran.
const TANDA=/[\u06D6-\u06DC\u06DE\u06E9\u08D6]/g;
// potong ayat menjadi kata; tanda waqaf yang berdiri sendiri ikut kata sebelumnya, teks tidak diubah
function kata(t){const o=[];for(const w of t.split(' ')){const inti=w.replace(TANDA,'').replace(/[\u06D5\u06E0-\u06E4]/g,'');if(!inti&&o.length)o[o.length-1]+=' '+w;else o.push(w)}
  if(o.length>1&&!o[0].replace(TANDA,'').trim()){o[1]=o[0]+' '+o[1];o.shift()}return o}
const polos=t=>t.replace(TANDA,'').replace(/ \u06D5/g,'').replace(/\s+/g,' ').trim();
const angka=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const nomor=n=>`<span class="no" aria-label="ayat ${n}">${angka(n)}</span>`;
const bersih=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const cari=n=>SURAT.find(s=>s.n===n);
const ayatHtml=(s,a,o={})=>{const [ar,la,id]=s.ayat[a-1];return `<p class="ar" lang="ar" dir="rtl">${o.kata?kata(ar).map((w,i)=>`<span class="kt" data-k="${i}">${w}</span>`).join(' '):ar} ${nomor(a)}</p>${S.latin&&!o.sunyi?`<p class="la">${bersih(la)}</p>`:''}${S.arti&&!o.sunyi?`<p class="ti">${bersih(id)}</p>`:''}`};
const jeda=ms=>{const g=GEN;return new Promise(r=>setTimeout(()=>{if(g===GEN)r()},ms))};

// ---------- 1. Tirukan ----------
function tirukan(n,b){const s=cari(n),[d,e]=s.bag[b],g=GEN;let a=d,ke=0,fase='siap',henti=false,suaraku=null,lompat=null,mulai=0,durasi=0;siapkan(n,d,e);
  const total=(e-d+1)*S.ulang;
  kepala(`Tirukan ${s.nama}`,()=>pindah(()=>surat(n)));
  app.innerHTML=`<div class="sesi"><div class="maju"><i id="mj"></i></div><section class="mushaf satu" id="isi"></section>
   <div class="giliran" id="gl"><div class="cincin"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle id="cr" cx="50" cy="50" r="44" pathLength="100"/></svg><span id="ik"></span></div><div><h2 id="jd"></h2><p id="kt"></p></div></div>
   <div class="kendali"><button class="btn w" id="ul">↺ Ulangi ayat</button><button class="btn" id="mn">Mulai</button><button class="btn w" id="lj">Lewati ›</button></div>
   <div class="setel"><label>Diulang <select id="sl">${[1,2,3,5].map(x=>`<option value="${x}" ${x===S.ulang?'selected':''}>${x} kali</option>`).join('')}</select></label><label>Kecepatan <select id="cp"><option value="1">Biasa</option><option value=".8" ${S.cepat<1?'selected':''}>Pelan</option></select></label><label class="cek"><input type="checkbox" id="rk" ${S.rekam?'checked':''}> Rekam dan putar suaraku</label></div></div>`;
  const gambar=()=>{$('#isi').innerHTML=ayatHtml(s,a);$('#isi').scrollTop=0};
  const tulis=(f,ik,jd,kt)=>{fase=f;$('#gl').dataset.f=f;$('#ik').textContent=ik;$('#jd').textContent=jd;$('#kt').textContent=kt;$('#mj').style.width=(((a-d)*S.ulang+ke)/total*100)+'%'};
  const cincin=ms=>{const c=$('#cr');c.style.transition='none';c.style.strokeDashoffset=100;c.getBoundingClientRect();c.style.transition=`stroke-dashoffset ${ms}ms linear`;c.style.strokeDashoffset=0};
  const tunggu=ms=>new Promise(r=>{const t=setTimeout(()=>{lompat=null;r()},ms);lompat=()=>{clearTimeout(t);lompat=null;r()}});
  let jalan=0;
  async function putarTerus(){const j=++jalan,hidup=()=>g===GEN&&j===jalan;$('#mn').textContent='Ⅱ Jeda';
    while(hidup()){gambar();
      while(hidup()&&ke<S.ulang){
        const ms=lama(n,a)*1000/S.cepat;tulis('dengar','👂','Dengarkan',S.ulang>1?`Putaran ${ke+1} dari ${S.ulang}`:'Perhatikan panjang pendeknya');cincin(ms);
        const r=await baca(n,a);if(!hidup())return;if(r==='gagal'){berhenti();return}
        if(S.rekam)try{await mulaiRekam()}catch(x){S.rekam=false;save();$('#rk').checked=false;toast('Mikrofon belum diizinkan. Latihan lanjut tanpa rekaman.')}
        if(!hidup()){selesaiRekam();return}
        nada('giliran');tulis('tiru','🗣️','Giliranmu!','Tirukan dengan suara jelas');const w=lama(n,a)*1450+1300;cincin(w);await tunggu(w);
        if(rekam){const u=await selesaiRekam();if(!hidup())return;if(u){tulis('putar','🎧','Ini suaramu','Sudah mirip?');await bunyi(u);URL.revokeObjectURL(u)}}
        if(!hidup())return;ke++}
      if(!hidup())return;if(a<e){a++;ke=0}else break}
    if(!hidup())return;
    // gabungkan satu bagian
    if(e>d){for(let x=d;x<=e;x++){a=x;ke=S.ulang;gambar();tulis('dengar','📖','Sambungkan',`Baca bersama, ayat ${x} dari ${d} sampai ${e}`);cincin(lama(n,x)*1000/S.cepat);const r=await baca(n,x);if(!hidup())return;if(r==='gagal'){berhenti();return}}}
    beres(n,b,'t',3)}
  function berhenti(){jalan++;diam();selesaiRekam();lompat=null;const c=$('#cr');c.style.transition='none';c.style.strokeDashoffset=100;tulis('siap','⏸️','Berhenti sebentar','Tekan lanjut kalau sudah siap');$('#mn').textContent='▶ Lanjut'}
  gambar();tulis('siap','👂',`Ayat ${d} sampai ${e}`,'Dengarkan ayatnya, lalu tirukan.');$('#mn').textContent='▶ Mulai';
  $('#mn').onclick=()=>{if(fase==='siap')putarTerus();else berhenti()};
  $('#ul').onclick=()=>{berhenti();ke=0;putarTerus()};
  $('#lj').onclick=()=>{if(fase==='tiru'&&lompat){lompat();return}berhenti();if(a<e){a++;ke=0;putarTerus()}else beres(n,b,'t',2)};
  $('#sl').onchange=v=>{S.ulang=+v.target.value;ke=Math.min(ke,S.ulang-1);save()};$('#cp').onchange=v=>{S.cepat=+v.target.value;save()};$('#rk').onchange=v=>{S.rekam=v.target.checked;save()};
  BERES=()=>{selesaiRekam()}}

// ---------- 2. Hafalkan ----------
function hafalkan(n,b,hanya){const s=cari(n),[d,e]=hanya?[hanya[0],hanya[hanya.length-1]]:s.bag[b],daftar=hanya||[...Array(e-d+1)].map((_,i)=>d+i);let ulangi=0;siapkan(n,d,e);
  // langkah: tiap ayat separuh lalu semua, terakhir seluruh bagian
  const L=[];for(const a of daftar){if(kata(s.ayat[a-1][0]).length>1)L.push({a:[a],t:.5});L.push({a:[a],t:1})}if(daftar.length>1&&!hanya)L.push({a:daftar,t:1});let i=0;
  kepala(`Hafalkan ${s.nama}`,()=>pindah(()=>surat(n)));
  const tunjuk=()=>{const k=L[i];let intip=0;diam();
    app.innerHTML=`<div class="sesi"><div class="maju"><i style="width:${i/L.length*100}%"></i></div>
     <div class="aba"><h2>${k.a.length>1?'Baca satu bagian penuh':k.t<1?'Lengkapi kata yang tertutup':'Sekarang tanpa melihat'}</h2><p>${k.t<1?'Baca ayatnya sampai selesai. Ketuk kotak kalau lupa.':'Baca dari hafalan dengan suara jelas. Ketuk kotak kalau lupa.'}</p></div>
     <section class="mushaf satu" id="isi">${k.a.map(a=>ayatHtml(s,a,{kata:1,sunyi:1})).join('')}</section>
     <div class="kendali" id="kd"><button class="btn w" id="aw">💡 Dengar awalnya</button><button class="btn" id="sd">Sudah kubaca</button></div></div>`;
    document.querySelectorAll('#isi .ar').forEach((p,x)=>{const w=[...p.querySelectorAll('.kt')],sisa=(k.a[x]+i)%2;w.forEach((q,y)=>{if(k.t===1||w.length===2?k.t===1||y===1:y%2===sisa){q.classList.add('tutup');q.setAttribute('role','button');q.setAttribute('aria-label','kata tertutup');q.onclick=()=>{if(q.classList.contains('tutup')){q.classList.remove('tutup');q.classList.add('intip');q.removeAttribute('aria-label');intip++;nada('ketuk')}}}})});
    $('#aw').onclick=async()=>{const g=GEN,a=k.a[0];await Promise.race([baca(n,a),jeda(Math.min(2600,lama(n,a)*450))]);if(g===GEN)diam()};
    $('#sd').onclick=async()=>{const g=GEN;document.querySelectorAll('.kt').forEach(q=>q.classList.remove('tutup'));
      $('#kd').innerHTML='<p class="tanya">Dengarkan, lalu cocokkan dengan bacaanmu.</p><button class="btn w" id="bl">Belum, ulangi</button><button class="btn g" id="ck">Cocok!</button>';
      $('#bl').onclick=()=>{ulangi++;if(k.t===1&&k.a.length===1&&i>0&&L[i-1].a[0]===k.a[0])i--;tunjuk()};
      $('#ck').onclick=()=>{nada('benar');i++;if(i<L.length)tunjuk();else{diam();if(hanya){const p=P(n);p.perlu=p.perlu.filter(x=>!hanya.includes(x));save();toast('Ayat yang tersendat sudah dilatih.');pindah(()=>surat(n))}else beres(n,b,'h',ulangi<=1?3:ulangi<=3?2:1)}};
      for(const a of k.a){const r=await baca(n,a);if(r!==true||g!==GEN)break}}};
  tunjuk()}

// ---------- 3. Setoran dan muraja'ah ----------
function setoran(n){const s=cari(n);siapkan(n,1,Math.min(20,s.ayat.length));
  kepala(`Setoran ${s.nama}`,()=>pindah(()=>surat(n)));
  app.innerHTML=`<div class="hal sempit tengah"><div class="besar">${tanaman(n,tahap(n)===3?3:2,haus(n))}</div><h2>Siapa yang menyimak?</h2><p class="soft">Baca surat ${s.nama} dari awal sampai akhir tanpa melihat.</p>
   <div class="dua"><button class="pil" id="or"><b>Ayah, Ibu, atau Guru</b><span>Berikan layar kepada penyimak. Teks lengkap ada di layar.</span></button><button class="pil" id="sn"><b>Aku sendiri</b><span>Rekam bacaanmu, lalu dengarkan dan cocokkan dengan teksnya.</span></button></div></div>`;
  $('#or').onclick=()=>pindah(()=>simak(n,null));$('#sn').onclick=()=>pindah(()=>rekamSendiri(n))}
function rekamSendiri(n){const s=cari(n);let on=false;kepala(`Setoran ${s.nama}`,()=>pindah(()=>surat(n)));BERES=()=>{selesaiRekam()};
  app.innerHTML=`<div class="hal sempit tengah"><h2 id="jd">Siap membaca ${s.nama}?</h2><p class="soft" id="kt">Tekan tombol merah, baca basmalah, lalu baca ${s.ayat.length} ayat dari hafalan.</p><button class="mik" id="mk" aria-label="Mulai merekam"><i></i></button><p class="soft" id="wk">Rekaman hanya ada di perangkat ini dan hilang setelah ditutup.</p><button class="btn w" id="tn">Lanjut tanpa merekam</button></div>`;
  $('#tn').onclick=()=>pindah(()=>simak(n,null,true));
  $('#mk').onclick=async()=>{const g=GEN;if(!on){try{await mulaiRekam()}catch(e){toast('Mikrofon belum diizinkan. Kamu tetap bisa lanjut tanpa merekam.');return}if(g!==GEN){selesaiRekam();return}on=true;$('#mk').classList.add('on');$('#mk').setAttribute('aria-label','Selesai merekam');$('#jd').textContent='Merekam. Bacalah dengan tenang.';$('#kt').textContent='Tekan lagi kalau sudah selesai.';$('#tn').hidden=true}
    else{on=false;const u=await selesaiRekam();pindah(()=>simak(n,u,true))}}}
function simak(n,rek,sendiri){const s=cari(n),tdk=new Set();kepala(`Menyimak ${s.nama}`,()=>pindah(()=>surat(n)));
  app.innerHTML=`<div class="sesi"><div class="aba"><h2>${sendiri?'Cocokkan bacaanmu':'Untuk penyimak'}</h2><p>Ketuk ayat yang salah, terbalik, atau tersendat. Biarkan ayat yang lancar.</p>${rek?'<audio controls id="rek"></audio>':''}</div>
   <section class="mushaf" id="isi"><p class="ar bas" lang="ar" dir="rtl">${BASMALAH[0]}</p>${s.ayat.map((_,i)=>`<button class="ay" data-a="${i+1}" aria-pressed="false">${ayatHtml(s,i+1,{sunyi:1})}<small>perlu diulang</small></button>`).join('')}</section>
   <div class="kendali"><span class="hit" id="ht">Semua ayat lancar</span><button class="btn g" id="sl">Selesai menyimak</button></div></div>`;
  if(rek){$('#rek').src=rek;BERES=()=>URL.revokeObjectURL(rek)}
  document.querySelectorAll('.ay').forEach(b=>b.onclick=()=>{const a=+b.dataset.a;tdk.has(a)?tdk.delete(a):tdk.add(a);b.setAttribute('aria-pressed',tdk.has(a));$('#ht').textContent=tdk.size?`${tdk.size} ayat perlu diulang`:'Semua ayat lancar'});
  $('#sl').onclick=()=>hasilSetoran(n,[...tdk].sort((x,y)=>x-y))}
const JARAK=[1,3,7,14,30];
function hasilSetoran(n,salah){const s=cari(n),p=P(n),dulu=!!p.hafal,lulus=salah.length<=Math.floor(s.ayat.length*.2);
  p.perlu=salah;if(lulus){if(!dulu){p.hafal=hari();p.lvl=0}else if(!salah.length)p.lvl=Math.min(4,p.lvl+1);p.next=tambahHari(JARAK[p.lvl])}else if(dulu){p.lvl=0;p.next=tambahHari(1)}
  S.akhir=n;catat(dulu?'ulang':'latih');const e=lulus?(dulu?6:12):2;tambahEmbun(e);if(lulus)nada('mekar');
  pindah(()=>{kepala(s.nama,()=>pindah(()=>surat(n)));
   app.innerHTML=`<div class="hal sempit tengah"><div class="besar ${lulus?'mekar':''}">${tanaman(n,tahap(n),haus(n))}</div><h2>${lulus?(dulu?`${s.nama} segar lagi!`:`${s.nama} mekar!`):'Sedikit lagi!'}</h2>
    <p class="soft">${lulus?`Muraja'ah berikutnya ${tanggal(p.next)}.`:`${salah.length} ayat masih perlu dilatih. Setelah itu coba setoran lagi.`}</p>${salah.length?`<p>Latih ayat ${salah.join(', ')}.</p>`:''}<p class="emb">💧 +${e} embun</p>
    <div class="row mid">${salah.length?'<button class="btn" id="la">Latih ayat itu</button>':''}<button class="btn ${salah.length?'w':''}" id="tm">Ke taman</button></div></div>`;
   if(salah.length)$('#la').onclick=()=>pindah(()=>hafalkan(n,0,salah));$('#tm').onclick=()=>pindah(taman);cekTamu()})}
