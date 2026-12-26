// Permainan hafalan. Semua soal dibuat dari teks surat di data.js.
const RI=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},pilih=a=>a[RI(0,a.length-1)];
const huruf=t=>polos(t).normalize('NFD').replace(/[^\u0621-\u063A\u0641-\u064A]/g,'');
const potong=(t,k=5)=>{const w=kata(t).map(polos);return w.length>k?w.slice(0,k).join(' ')+' …':w.join(' ')};
const unik=(a,f)=>{const s=new Set();return a.filter(x=>{const k=f(x);if(s.has(k))return false;s.add(k);return true})};
const arab=t=>`<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const semuaAyat=s=>s.ayat.map((_,i)=>({s:s.n,a:i+1}));
const teks=x=>cari(x.s).ayat[x.a-1][0];
// ayat pengecoh: dari surat yang sama dulu, lalu surat tetangga
function pengecoh(x,f,n,larang=[]){const s=cari(x.s),i=SURAT.indexOf(s),lain=[SURAT[i-1],SURAT[i+1],SURAT[i+2]].filter(Boolean).flatMap(semuaAyat),no=new Set([f(x),...larang.map(f)]);
  return unik([...acak(semuaAyat(s)),...acak(lain)],f).filter(y=>!no.has(f(y))).slice(0,n)}
const BUAT={
 sambung(x){const s=cari(x.s);if(x.a>=s.ayat.length)return;const f=y=>huruf(potong(teks(y),6));if(semuaAyat(s).filter(y=>huruf(teks(y))===huruf(teks(x))).length>1)return;
  const b={s:x.s,a:x.a+1};if(f(b)===f(x))return;const o=pengecoh(b,f,2,[x]);return {j:'Apa ayat selanjutnya?',st:arab(teks(x)),su:x,o:acak([b,...o]).map(y=>({h:arab(potong(teks(y),6)),ok:y===b})),sb:b}},
 hilang(x){const w=kata(teks(x));if(w.length<2)return;const i=RI(0,w.length-1),k=huruf(w[i]);if(k.length<2)return;const s=cari(x.s),i0=SURAT.indexOf(s),kan=[s,SURAT[i0+1]||SURAT[i0-1]].flatMap(q=>acak(q.ayat.flatMap(a=>kata(a[0]).map(polos))));
  const o=unik(kan,huruf).filter(q=>huruf(q)!==k&&huruf(q).length>1).slice(0,2);return {j:'Kata apa yang hilang?',st:arab(w.map((q,y)=>y===i?'<i class="lubang"></i>':q).join(' ')),su:x,diam:1,o:acak([{h:arab(polos(w[i])),ok:true},...o.map(q=>({h:arab(q)}))]),sb:x}},
 dengar(x){const f=y=>huruf(potong(teks(y),6)),o=pengecoh(x,f,2);return {j:'Ayat mana yang dibaca?',st:'<div class="kuping">👂</div>',su:x,auto:1,o:acak([x,...o]).map(y=>({h:arab(potong(teks(y),6)),ok:y===x}))}},
 arti(x){const id=y=>cari(y.s).ayat[y.a-1][2];if(id(x).length>130)return;const o=pengecoh(x,id,12).filter(y=>huruf(teks(y))!==huruf(teks(x))&&id(y).length<=130).slice(0,2);if(o.length<2)return;return {j:'Apa arti ayat ini?',st:arab(teks(x)),su:x,o:acak([x,...o]).map(y=>({h:`<span class="ti">${bersih(id(y))}</span>`,ok:y===x}))}},
 susunKata(x){const w=kata(teks(x)).map(polos);if(w.length<3||w.length>8)return;return {j:'Susun kata menjadi ayat',su:x,diam:1,urut:w,sb:x}},
 susunAyat(x,b){const s=cari(x.s),[d,e]=b||s.bag.find(q=>x.a>=q[0]&&x.a<=q[1]),u=[];for(let a=d;a<=e;a++)u.push(potong(s.ayat[a-1][0],5));if(new Set(u.map(huruf)).size<3)return;return {j:`Urutkan ayat ${d} sampai ${e}`,urut:u,ayat:[x.s,d,e]}},
 surat(x){const s=cari(x.s),o=acak(SURAT.filter(q=>q!==s&&Math.abs(q.n-s.n)<9)).slice(0,2);if(SURAT.some(q=>q!==s&&q.ayat.some(a=>huruf(a[0])===huruf(teks(x)))))return;return {j:'Ini ayat dari surat apa?',st:arab(teks(x)),su:x,auto:1,o:acak([s,...o]).map(q=>({h:`<b>${q.nama}</b>`,ok:q===s}))}}};
function soal(jenis,kolam,b){for(let i=0;i<14;i++){const q=BUAT[jenis](pilih(kolam),b);if(q){q.jenis=jenis;return q}}return null}
function permainan(n,b){const s=cari(n),[d,e]=s.bag[b],k=semuaAyat(s).filter(x=>x.a>=d&&x.a<=e);siapkan(n,d,Math.min(e+1,s.ayat.length));
  const Q=['dengar','hilang','susunKata','sambung','arti','susunAyat'].map(j=>soal(j,k,[d,e])||soal(pilih(['hilang','dengar']),k)).filter(Boolean);
  main(`Main ${s.nama}`,Q,()=>pindah(()=>surat(n)),salah=>beres(n,b,'m',salah<=1?3:salah<=3?2:1))}
function kuis(){let k=SURAT.filter(s=>tahap(s.n)>=2||P(s.n).hafal);if(k.length<2)k=SURAT.filter(s=>tahap(s.n)>=1);if(k.length<2)k=SURAT.slice(0,3);
  const kol=k.flatMap(semuaAyat),J=acak(['surat','surat','sambung','sambung','hilang','dengar','arti','susunKata']);
  main('Kuis taman',J.map(j=>soal(j,kol)||soal('dengar',kol)),()=>pindah(taman),salah=>{const e=salah<=1?6:salah<=3?4:2;catat('kuis');tambahEmbun(e);nada('mekar');pindah(()=>{kepala('Kuis taman',()=>pindah(taman));app.innerHTML=`<div class="hal sempit tengah"><h2>${salah<=1?'Hafalanmu kuat!':'Kuis selesai!'}</h2>${bint(salah<=1?3:salah<=3?2:1)}<p class="soft">${salah?`${salah} kali memilih jawaban lain dulu.`:'Semua benar pada percobaan pertama.'}</p><p class="emb">💧 +${e} embun</p><div class="row mid"><button class="btn w" id="lg">Main lagi</button><button class="btn" id="tm">Ke taman</button></div></div>`;$('#lg').onclick=()=>pindah(kuis);$('#tm').onclick=()=>pindah(taman);cekTamu()})})}
function main(judul,Q,balik,usai){let i=0,salah=0;kepala(judul,balik);
  const lanjut=()=>{i++;if(i<Q.length)tampil();else{diam();usai(salah)}};
  const benar=async q=>{nada('benar');const k=$('#kd');k.innerHTML='<p class="tanya ok">Benar!</p><button class="btn" id="nx">Lanjut ›</button>';$('#nx').onclick=lanjut;$('#nx').focus({preventScroll:true});
    const g=GEN,y=i;await jeda(350);if(q.ayat){for(let a=q.ayat[1];a<=q.ayat[2];a++){if(g!==GEN||y!==i||await baca(q.ayat[0],a)!==true)break}}else if(q.sb&&g===GEN&&y===i)baca(q.sb.s,q.sb.a)};
  const tampil=()=>{diam();const q=Q[i];let gagal=false;
    app.innerHTML=`<div class="sesi main"><div class="maju"><i style="width:${i/Q.length*100}%"></i></div><div class="aba"><h2>${q.j}</h2></div>
     ${q.urut?`<div class="jawab" id="jw" dir="rtl"></div><div class="ubin ${q.ayat?'panjang':''}" id="ub" dir="rtl"></div>`:`<section class="mushaf stem">${q.st}</section><div class="opsi">${q.o.map((o,x)=>`<button class="op" data-x="${x}">${o.h}</button>`).join('')}</div>`}
     <div class="kendali" id="kd">${q.diam&&!q.urut||q.ayat?'':`<button class="btn w" id="pt">🔊 ${q.urut?'Bantu, dengarkan':q.auto?'Dengar lagi':'Dengarkan'}</button>`}</div></div>`;
    const pt=$('#pt');if(pt)pt.onclick=()=>baca(q.su.s,q.su.a);if(q.auto)baca(q.su.s,q.su.a);
    if(!q.urut){document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const o=q.o[b.dataset.x];if(o.ok){b.classList.add('ok');document.querySelectorAll('.op').forEach(z=>z.disabled=true);const l=$('.lubang');if(l){l.outerHTML=`<b class="isi">${b.textContent}</b>`}benar(q)}else{salah++;b.classList.add('no');b.disabled=true;nada('salah');if(q.su&&!q.diam&&q.jenis!=='sambung')baca(q.su.s,q.su.a)}});return}
    // susun: ketuk ubin sesuai urutan
    let p=0;const U=acak(q.urut.map((t,x)=>({t,x})));if(U.every((u,x)=>u.x===x))U.reverse();
    $('#jw').innerHTML=(q.ayat?[0]:q.urut).map(()=>`<span class="slot ${q.ayat?'pj':''}"></span>`).join('');$('#ub').innerHTML=U.map((u,x)=>`<button class="ub ar" lang="ar" data-x="${x}">${u.t}</button>`).join('');
    document.querySelectorAll('.ub').forEach(b=>b.onclick=()=>{if(huruf(U[b.dataset.x].t)===huruf(q.urut[p])){const sl=$('#jw').children[p];sl.innerHTML=arab(q.urut[p]);sl.classList.add('ada');b.classList.add('habis');b.disabled=true;p++;if(q.ayat&&p<q.urut.length)$('#jw').insertAdjacentHTML('beforeend','<span class="slot pj"></span>');nada('ketuk');if(p===q.urut.length)benar(q)}
      else{if(!gagal){salah++;gagal=true}nada('salah');b.classList.remove('goyang');b.getBoundingClientRect();b.classList.add('goyang')}})};
  tampil()}
