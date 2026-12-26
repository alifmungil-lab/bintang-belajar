'use strict';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const app=$('#app'),head=$('#head'),modal=$('#modal'),KUNCI='lentera-v1';
const hari=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const S=Object.assign({it:{},b:0,lt:0,misi:{},set:{latin:true,rebana:true,efek:true,tempo:1}},(()=>{try{return JSON.parse(localStorage.getItem(KUNCI))||{}}catch(e){return{}}})());
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}};
const H=Object.fromEntries(HAFALAN.map(h=>[h.id,h])),st=id=>S.it[id]||(S.it[id]={s:0,l:0,d:0,u:0}),lihat=id=>S.it[id]||{s:0,l:0,d:0,u:0};
const hafal=id=>lihat(id).s>=5,isiT=t=>HAFALAN.filter(h=>h.t==t),nHafal=t=>isiT(t).filter(h=>hafal(h.id)).length,jatuh=()=>HAFALAN.filter(h=>hafal(h.id)&&lihat(h.id).d<=hari());
const JEDA=[1,1,3,7,14,30];
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const latin=h=>h.p.map(x=>x[1]).join(' ').replace(/- /g,'-'),arab=h=>h.p.map(x=>x[0]).join(' '),arti=h=>h.p.map(x=>x[2]).join(' ');
const la=t=>S.set.latin?`<span class="la">${t}</span>`:'';
const isi=(x,a=1)=>`<span class="ar" lang="ar">${x[0]}</span>${la(x[1])}${a?`<span class="arti">${x[2]}</span>`:''}`;
const I={balik:'<path d="M15 5l-7 7 7 7"/>',bunyi:'<path d="M4 10v4h4l5 4V6L8 10zM16.5 9q2 3 0 6M19 6.5q4 5.500 0 11"/>',mik:'<path d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>',ulang:'<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>',main:'<path d="M8 5l11 7-11 7z"/>',album:'<path d="M5 4h14v16H5zM9 4v16M13 9h3"/>',misi:'<path d="M5 7l2 2 3-4M5 16l2 2 3-4M13 7h6M13 16h6"/>',ortu:'<path d="M8 10a3 3 0 1 0 0-.1M16.500 11a2.300 2.300 0 1 0 0-.1M2.500 20q0-6 5.500-6t5.500 6M15 14.500q6-1 6.500 5.500"/>',stop:'<path d="M7 7h10v10H7z" fill="currentColor"/>',cahaya:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M5.600 18.400l2-2M16.400 7.600l2-2"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>',cek:'<path d="M5 13l4.500 4.500L19 7"/>',buang:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const bintang=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z" fill="#ffb52e"/></svg>`;
const efek=n=>S.set.efek&&Bunyi.efek(n);
const M=q=>$(q,modal);
let bersih=[];const nanti=(f,ms)=>{const t=setTimeout(f,ms);bersih.push(()=>clearTimeout(t));return t};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
function layar(judul,balik,html,o={}){bersih.forEach(f=>f());bersih=[];Rekam.henti();modal.hidden=true;
 head.innerHTML=(balik?`<button class="bulat" id="blk" aria-label="Kembali">${ic('balik')}</button>`:'')+`<h1>${judul}</h1><div class="koin" aria-label="${S.b} bintang">${bintang}<span>${S.b}</span></div>`;
 app.innerHTML=o.polos?html:`<div class="gulir">${html}</div>`;if(balik)$('#blk').onclick=()=>{efek('ketuk');balik()};Bunyi.rebana(o.rebana&&S.set.rebana)}
const on=(q,f)=>$$(q,app).forEach(b=>b.onclick=e=>f(b,e));
function dapat(n){S.b+=n;simpan();const k=$('.koin span');if(k)k.textContent=S.b}
function percik(n=16){for(let i=0;i<n;i++){const e=document.createElement('i');e.className='percik';e.style.cssText=`left:${35+Math.random()*30}vw;top:${45+Math.random()*25}vh;--x:${(Math.random()-.5)*60}vw;--y:${-20-Math.random()*45}vh;animation-delay:${Math.random()*.4}s`;document.body.append(e);setTimeout(()=>e.remove(),2100)}}
function dialog(html,tutup=true){modal.innerHTML=`<div class="kotak" role="dialog" aria-modal="true">${html}</div>`;modal.hidden=false;modal.onclick=e=>{if(tutup&&e.target==modal)modal.hidden=true}}

/* ---------- misi harian ---------- */
const MISI=[['langkah','Selesaikan 3 langkah hafalan',3],['setor','Setor atau ulang 1 hafalan',1],['main','Mainkan 1 permainan',1]];
function misi(k){if(S.misi.h!=hari())S.misi={h:hari()};if(k){const m=MISI.find(x=>x[0]==k),v=S.misi[k]=(S.misi[k]||0)+1;if(v==m[2]){dapat(5);setTimeout(()=>toast(`Misi selesai: ${m[1]}. Kamu mendapat 5 bintang!`),900)}simpan()}return S.misi}

/* ---------- kampung ---------- */
function rekom(){return HAFALAN.find(h=>{const s=lihat(h.id).s;return s>0&&s<5})||HAFALAN.find(h=>!lihat(h.id).s)}
function kampung(){const h=rekom(),j=jatuh().length,m=misi(),sisa=MISI.filter(x=>(m[x[0]]||0)<x[2]).length,n=HAFALAN.filter(x=>hafal(x.id)).length;
 const tmp=t=>`<button class="tmp" data-t="${t.id}" aria-label="${t.n}, ${nHafal(t.id)} dari 4 hafal">${tempatSvg(t,nHafal(t.id))}<span>${t.n}<small>${nHafal(t.id)} dari 4 hafal</small></span></button>`;
 const kata=j?`Ada ${j} hafalan yang cahayanya mulai redup. Yuk, ulang!`:!n&&!S.b?'Hai, aku Kiki! Setiap doa dan hadis yang kamu hafal menyalakan satu lampu di kampung ini.':h?`${n} dari ${HAFALAN.length} lampu sudah menyala. Lanjut, yuk!`:'Semua lampu menyala! Kampung kita terang sekali.';
 layar('Lentera Cilik',null,`<div class="kampung"><div class="sapa">${kiki()}<div><p>${kata}</p>${j?`<button class="btn k" id="ul">${ic('ulang')}Ulang hafalan</button>`:h?`<button class="btn k" id="lj">${lihat(h.id).s?'Lanjutkan':'Mulai'}: ${h.n}</button>`:''}</div>${lentera(S.lt)}</div>
 <div class="jalan">${TEMPAT.filter(t=>t.j=='doa').map(tmp).join('')}</div><div class="papan">Taman Hadis</div><div class="jalan dua">${TEMPAT.filter(t=>t.j=='hadis').map(tmp).join('')}</div></div>`,{polos:1,rebana:1});
 app.innerHTML=`<div style="position:absolute;inset:0;display:flex;flex-direction:column"><div style="flex:1;position:relative"><div class="gulir">${app.innerHTML}</div></div><nav>
 <button data-n="ulang" class="${j?'ada':''}">${ic('ulang')}Ulang${j?`<em>${j}</em>`:''}</button><button data-n="main">${ic('main')}Main</button><button data-n="misi">${ic('misi')}Misi${sisa?`<em>${sisa}</em>`:''}</button><button data-n="album">${ic('album')}Album</button><button data-n="ortu">${ic('ortu')}Orang Tua</button></nav></div>`;
 on('[data-t]',b=>{efek('ketuk');tempat(b.dataset.t)});on('#lj',()=>hafalan(h.id));on('#ul',ulang);on('[data-n]',b=>{efek('ketuk');({ulang,main:permainan,misi:halMisi,album,ortu})[b.dataset.n]()})}
function tempat(id){const t=TEMPAT.find(x=>x.id==id);
 layar(t.n,kampung,`<div class="hal"><h2>${t.j=='doa'?'Pilih doa':'Pilih hadis'}</h2><p>Setiap hafalan punya 5 lentera kecil. Nyalakan semuanya!</p><div class="pil">${isiT(id).map(h=>{const s=lihat(h.id);return`<button class="kartu" data-h="${h.id}">${ikon(h.id)}<div><h3>${h.n}</h3><div class="ar" lang="ar">${arab(h)}</div><div class="lam" aria-label="${s.s} dari 5 langkah">${[0,1,2,3,4].map(i=>`<i class="${i<s.s?'on':''}"></i>`).join('')}</div>${s.u?'<span class="cap">Lulus diuji</span>':hafal(h.id)?(s.d<=hari()?'<span class="cap u">Waktunya ulang</span>':'<span class="cap">Hafal</span>'):''}</div></button>`}).join('')}</div></div>`);
 on('[data-h]',b=>{efek('ketuk');hafalan(b.dataset.h)})}

/* ---------- lima langkah ---------- */
const LANGKAH=['Baca','Susun','Arti','Sambung','Setor'];
function hafalan(id,k){const h=H[id],s=lihat(id);if(k==null)k=s.s>=5?0:s.s;const f=[baca,susun,artiStep,sambung,setor][k];
 const kembali=()=>tempat(h.t);
 layar(h.n,kembali,`<div class="langkah"><div class="jejak">${LANGKAH.map((x,i)=>`<button data-k="${i}" aria-label="Langkah ${i+1}: ${x}"><span class="${i==k?'kini':''} ${i<s.s?'ok':''}"><i></i>${x}</span></button>`).join('')}</div><div class="kini-isi" id="isi"></div><div class="kaki baris tengah" id="kaki"></div></div>`);
 on('[data-k]',b=>{const n=+b.dataset.k;if(n<=lihat(id).s)hafalan(id,n);else toast(`Selesaikan dulu langkah “${LANGKAH[lihat(id).s]}”.`)});
 f(h,$('#isi'),$('#kaki'),()=>selesai(h,k))}
function selesai(h,k){const s=st(h.id),baru=s.s<=k;if(baru)s.s=k+1;dapat(baru?2:1);misi('langkah');efek('lampu');percik(8);
 dialog(`${kiki()}<h2>${['Bagus, sudah dibaca!','Susunannya tepat!','Kamu tahu artinya!','Hebat, tersambung semua!'][k]}</h2><p>Lentera “${LANGKAH[k]}” menyala. Kamu mendapat ${baru?2:1} bintang.</p><button class="btn h" id="lt">Lanjut: ${LANGKAH[k+1]}</button><button class="btn p s" id="sd">Cukup dulu</button>`,false);
 M('#lt').onclick=()=>hafalan(h.id,k+1);M('#sd').onclick=()=>tempat(h.t)}
const tekaPotongan=(h,x,n)=>{const ada=new Set(h.p.map(a=>a[0])),tk=new Set();const out=[];
 for(const o of acak(HAFALAN.filter(o=>o.j==h.j&&o.id!=h.id)))for(const a of acak(o.p)){if(out.length>=n)return out;if(!ada.has(a[0])&&!tk.has(a[0])&&!h.p.some(b=>b[2]==a[2])&&!a[2].includes(':')){tk.add(a[0]);out.push(a);break}}return out};
const durasi=x=>(700+x[0].replace(/[\u064b-\u0652\u0670 ]/g,'').length*170)/S.set.tempo;

function baca(h,isi_,kaki,lanjut){let n=0,jalan=0;const suara=Rekam.ada('g:'+h.id);
 isi_.innerHTML=`<div class="saat">${ikon(h.id)}<div><h2>${h.j=='doa'?'Kapan dibaca?':'Contohnya'}</h2><p>${h.saat}</p></div></div>
 <div class="bacaan">${h.p.map((x,i)=>`<button class="pot" data-p="${i}">${isi(x)}</button>`).join('')}</div>
 <div class="tengah tanya">Baca keras 3 kali sambil mengikuti cahaya<div class="tiga" style="margin-top:8px"><i></i><i></i><i></i></div></div>
 <p class="sumber">${h.s}${h.r?`, dari ${h.r}`:''}</p>${h.c?`<p class="catatan">${h.c}</p>`:''}${h.a?`<p class="catatan"><b>Coba hari ini:</b> ${h.a}</p>`:''}`;
 kaki.innerHTML=`<button class="btn p" id="dg">${ic(suara?'bunyi':'mik')}${suara?'Dengarkan':'Rekam contoh suara'}</button><button class="btn k" id="ck">${ic('cahaya')}Ikuti cahaya</button><button class="btn h" id="lj" ${st(h.id).s>0?'':'disabled'}>Lanjut</button>`;
 const pot=$$('.pot',isi_),padam=()=>pot.forEach(p=>p.classList.remove('sorot'));
 const hitung=()=>{n++;$$('.tiga i',isi_).forEach((x,i)=>x.classList.toggle('on',i<n));efek('ketuk');if(n>=3)$('#lj').disabled=false};
 const jalankan=i=>{padam();if(i>=h.p.length){jalan=0;$('#ck').disabled=false;return hitung()}pot[i].classList.add('sorot');pot[i].scrollIntoView({block:'nearest',behavior:'smooth'});nanti(()=>jalankan(i+1),durasi(h.p[i]))};
 $('#ck').onclick=()=>{if(jalan)return;jalan=1;$('#ck').disabled=true;Bunyi.siap();jalankan(0)};
 pot.forEach(p=>p.onclick=()=>{if(jalan)return;padam();p.classList.add('sorot');efek('ketuk')});
 $('#dg').onclick=()=>suara?Rekam.putar('g:'+h.id,hitung).catch(()=>toast('Rekaman tidak bisa diputar.')):perekam('g:'+h.id,h,()=>hafalan(h.id,0));
 $('#lj').onclick=lanjut}

function pilihTiga(h,x,wadah,benar,o={}){const dalam=acak(h.p.filter(a=>a[0]!=x[0]&&!(o.sudah||[]).includes(a[0]))).slice(0,2),ops=acak([x,...dalam,...tekaPotongan(h,x,2-dalam.length)]);let salah=0;
 wadah.innerHTML=`<div class="ops">${ops.map((a,i)=>`<button class="kep" data-o="${i}">${isi(a,0)}</button>`).join('')}</div>`;
 $$('.kep',wadah).forEach((b,i)=>b.onclick=()=>{if(wadah.kunci)return;if(ops[i]===x){wadah.kunci=1;b.classList.add('benar');efek('ya');nanti(()=>{wadah.kunci=0;benar(salah)},650)}else{salah++;efek('tidak');b.classList.remove('salah');void b.offsetWidth;b.classList.add('salah');if(salah>=2||ops.length<3)$$('.kep',wadah)[ops.indexOf(x)].classList.add('isyarat')}})}

function susun(h,isi_,kaki,lanjut){
 if(h.p.length<2){isi_.innerHTML=`<div class="saat">${ikon(h.id)}<div><h2>Yang mana ${h.n.toLowerCase()}?</h2><p>${h.p[0][2]}</p></div></div><div id="w"></div>`;return pilihTiga(h,h.p[0],$('#w'),lanjut)}
 let n=0,salah=0;const k=acak(h.p.map((x,i)=>i));if(k.every((x,i)=>x==i))k.reverse();
 isi_.innerHTML=`<p class="tanya">Ketuk potongan sesuai urutan bacaan. Mulai dari kanan!</p><div class="slot">${h.p.map(()=>'<div class="kos"></div>').join('')}</div><div class="kolam">${k.map(i=>`<button class="kep" data-i="${i}">${isi(h.p[i],0)}</button>`).join('')}</div>`;
 const slot=$('.slot');$$('.kep',isi_).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(n>=h.p.length)return;
  if(i==n){const d=document.createElement('div');d.className='pot';d.innerHTML=isi(h.p[i],0);slot.replaceChild(d,slot.children[n]);b.classList.add('lepas');$$('.isyarat',isi_).forEach(x=>x.classList.remove('isyarat'));n++;salah=0;efek('ya');if(n==h.p.length)nanti(lanjut,900)}
  else{salah++;efek('tidak');b.classList.remove('salah');void b.offsetWidth;b.classList.add('salah');if(salah>1)$(`[data-i="${n}"]`,isi_).classList.add('isyarat')}})}

function artiStep(h,isi_,kaki,lanjut){const ps=[...h.p,...tekaPotongan(h,null,Math.max(0,3-h.p.length))],A=acak(ps.map((x,i)=>i)),B=acak(ps.map((x,i)=>i));let a=null,b=null,n=0;
 isi_.innerHTML=`<p class="tanya">Jodohkan bacaan dengan artinya${h.p.length<3?`. Ada tamu dari ${h.j=='doa'?'doa':'hadis'} lain!`:''}</p><div class="jod"><div>${A.map(i=>`<button data-a="${i}"><span class="ar" lang="ar">${ps[i][0]}</span>${la(ps[i][1])}</button>`).join('')}</div><div>${B.map(i=>`<button data-b="${i}">${ps[i][2]}</button>`).join('')}</div></div>`;
 const cek=()=>{if(a==null||b==null)return;const x=$(`[data-a="${a}"]`),y=$(`[data-b="${b}"]`);x.classList.remove('pilih','salah');y.classList.remove('pilih','salah');
  if(a==b){x.classList.add('cocok');y.classList.add('cocok');x.disabled=y.disabled=true;efek('ya');if(++n==ps.length)nanti(lanjut,900)}else{efek('tidak');void x.offsetWidth;x.classList.add('salah');y.classList.add('salah')}a=b=null};
 $$('.jod button',isi_).forEach(t=>t.onclick=()=>{const kiri='a'in t.dataset;$$(kiri?'[data-a]':'[data-b]',isi_).forEach(z=>z.classList.remove('pilih'));t.classList.add('pilih');efek('ketuk');kiri?a=+t.dataset.a:b=+t.dataset.b;cek()})}

function sambung(h,isi_,kaki,lanjut){let n=0;
 const gambar=()=>{if(n>=h.p.length)return lanjut();
  isi_.innerHTML=`<p class="tanya">${n?'Apa sambungannya?':'Bagaimana awal bacaannya?'}<br><span class="arti">“${h.p[n][2]}”</span></p><div class="bacaan">${h.p.map((x,i)=>i<n?`<div class="pot">${isi(x,0)}</div>`:`<div class="pot tutup" aria-label="Belum terbuka">${lentera(S.lt,i==n)}</div>`).join('')}</div><div id="w"></div>`;
  pilihTiga(h,h.p[n],$('#w'),()=>{n++;n<h.p.length?gambar():lanjut()},{sudah:h.p.slice(0,n).map(x=>x[0])})};gambar()}

/* setor hafalan: dipakai langkah 5 dan ulangan */
function setorUI(h,isi_,kaki,hasil){let intip=0;
 const tutup=()=>{intip=0;isi_.innerHTML=`<div class="saat">${ikon(h.id)}<div><h2>Baca ${h.n.toLowerCase().replace('al-qur’an','Al-Qur’an')} tanpa melihat</h2><p>Baca dengan suara keras. Kalau lupa, ketuk satu lentera untuk mengintip.</p></div></div><div class="bacaan">${h.p.map((x,i)=>`<button class="pot tutup" data-i="${i}" aria-label="Lentera ${i+1}, ketuk untuk mengintip">${lentera(S.lt,0)}</button>`).join('')}</div>`;
  const rk=Rekam.ada('a:'+h.id);kaki.innerHTML=`<button class="btn p" id="rk">${ic('mik')}Rekam suaraku</button><button class="btn h" id="bk">Selesai membaca</button>`;
  $$('.pot',isi_).forEach((b,i)=>b.onclick=()=>{if(!b.classList.contains('tutup'))return;intip++;efek('ketuk');b.classList.remove('tutup');b.innerHTML=isi(h.p[i],0)});
  $('#bk').onclick=buka;$('#rk').onclick=()=>perekam('a:'+h.id,h,buka)};
 const buka=()=>{modal.hidden=true;isi_.innerHTML=`<p class="tanya">Cocokkan dengan bacaan ini. Apakah tadi benar semua?</p><div class="bacaan">${h.p.map(x=>`<div class="pot">${isi(x)}</div>`).join('')}</div>`;
  const a=Rekam.ada('a:'+h.id),g=Rekam.ada('g:'+h.id);
  kaki.innerHTML=`${a?`<button class="btn p" id="da">${ic('bunyi')}Suaraku</button>`:''}${g?`<button class="btn p" id="dg">${ic('bunyi')}Contoh</button>`:''}<button class="btn k" id="lp">Ada yang lupa</button><button class="btn h" id="bn">${ic('cek')}Benar semua</button>`;
  const pt=k=>()=>Rekam.putar(k).catch(()=>toast('Rekaman tidak bisa diputar.'));if(a)$('#da').onclick=pt('a:'+h.id);if(g)$('#dg').onclick=pt('g:'+h.id);
  $('#lp').onclick=()=>hasil(false,tutup);$('#bn').onclick=()=>{if(intip){toast('Bagus! Sekarang coba sekali lagi tanpa mengintip.');tutup()}else hasil(true,tutup)}};
 tutup()}
function setor(h,isi_,kaki){setorUI(h,isi_,kaki,(ok,lagi)=>{
 if(!ok){dialog(`${kiki()}<h2>Tidak apa-apa!</h2><p>Lupa itu biasa. Latih sambungannya sebentar, lalu setor lagi.</p><button class="btn k" id="x1">Latih “Sambung”</button><button class="btn p s" id="x2">Coba setor lagi</button>`,false);M('#x1').onclick=()=>hafalan(h.id,3);M('#x2').onclick=()=>{modal.hidden=true;lagi()};return}
 const s=st(h.id),baru=s.s<5;s.s=5;if(baru){s.l=1;s.d=hari()+1}dapat(baru?5:1);misi('langkah');misi('setor');simpan();efek('menang');percik(26);const t=TEMPAT.find(t=>t.id==h.t);
 dialog(`${ikon(h.id)}<h2>${baru?'Satu lampu menyala!':'Masih hafal!'}</h2><p>${baru?`${t.n} makin terang, dan stiker “${h.n}” masuk ke albummu. Kamu mendapat 5 bintang. Besok kita ulang lagi supaya tidak lupa.`:'Hafalanmu terjaga. Kamu mendapat 1 bintang.'}</p>${h.a?`<p class="catatan"><b>Coba hari ini:</b> ${h.a}</p>`:''}<button class="btn h" id="x1">Lihat kampung</button>`,false);M('#x1').onclick=kampung})}

/* ---------- ulang ---------- */
function ulang(){const q=jatuh();
 if(!q.length){const n=HAFALAN.filter(h=>hafal(h.id)),dekat=Math.min(...n.map(h=>lihat(h.id).d))-hari();
  layar('Ulang hafalan',kampung,`<div class="hal tengah"><div style="width:120px;margin:20px auto">${kiki()}</div><h2>${n.length?'Semua masih terang':'Belum ada yang perlu diulang'}</h2><p>${n.length?`Hafalan berikutnya diulang ${dekat==1?'besok':`${dekat} hari lagi`}. Kalau mau, kamu boleh mengulang sekarang.`:'Hafalkan satu doa atau hadis dulu, lalu kembali ke sini besok.'}</p>${n.length?`<div class="pil">${n.map(h=>`<button class="kartu" data-h="${h.id}">${ikon(h.id)}<div><h3>${h.n}</h3><span class="arti">${lihat(h.id).d-hari()} hari lagi</span></div></button>`).join('')}</div>`:''}</div>`);
  return on('[data-h]',b=>satu([H[b.dataset.h]],0))}
 satu(q,0)}
function satu(q,i){if(i>=q.length){layar('Ulang hafalan',kampung,`<div class="hal tengah"><div style="width:130px;margin:20px auto">${kiki()}</div><h2>Ulangan selesai</h2><p>${q.length} hafalan sudah kamu ulang.</p><div class="baris tengah" style="margin-top:20px"><button class="btn h" id="x">Kembali ke kampung</button></div></div>`);percik();efek('menang');return on('#x',kampung)}
 const h=q[i];layar(`Ulang ${i+1} dari ${q.length}`,kampung,`<div class="langkah"><div class="kini-isi" id="isi"></div><div class="kaki baris tengah" id="kaki"></div></div>`);
 setorUI(h,$('#isi'),$('#kaki'),ok=>{const s=st(h.id);misi('setor');if(ok){if(s.d<=hari())s.l=Math.min(5,s.l+1);s.d=hari()+JEDA[s.l];dapat(3);efek('lampu');percik(8);toast(`Terang lagi! Diulang ${JEDA[s.l]} hari lagi.`)}else{s.l=1;s.d=hari()+1;simpan();toast('Tidak apa-apa. Besok kita ulang lagi.')}satu(q,i+1)})}

/* ---------- permainan ---------- */
const kenal=n=>{const a=acak(HAFALAN.filter(h=>lihat(h.id).s>0)),b=HAFALAN.filter(h=>!lihat(h.id).s);return[...a,...b].slice(0,Math.max(n,a.length))};
function permainan(){const k=(id,g,n,d)=>`<button class="kartu" data-g="${id}">${g}<div><h3>${n}</h3><span class="arti">${d}</span></div></button>`;
 layar('Main',kampung,`<div class="hal"><h2>Pilih permainan</h2><p>Soalnya diambil dari doa dan hadis yang sudah kamu baca.</p><div class="pil">${k('kunang',kiki('ik'),'Tangkap Kunang-Kunang','Tangkap potongan bacaan sesuai urutannya.')+k('kapan',ikon('lupa'),'Baca Apa, Ya?','Lihat kejadiannya, lalu pilih bacaan yang tepat.')+k('pasang',ikon('terima'),'Kartu Pasangan','Cari gambar dan awal bacaan yang cocok.')}</div></div>`,{rebana:1});
 on('[data-g]',b=>({kunang,kapan,pasang})[b.dataset.g]())}
function tamat(n,teks,lagi){dapat(n);misi('main');efek('menang');percik(20);dialog(`${kiki()}<h2>Permainan selesai!</h2><p>${teks} Kamu mendapat ${n} bintang.</p><button class="btn k" id="x1">Main lagi</button><button class="btn p s" id="x2">Kembali</button>`,false);M('#x1').onclick=lagi;M('#x2').onclick=permainan}
function kapan(){const q=acak(kenal(8)).slice(0,8);let i=0,skor=0;
 const soal=()=>{if(i>=q.length)return tamat(Math.max(2,skor),`${skor} dari ${q.length} langsung tepat.`,kapan);const h=q[i],j=h.j;
  const lain=acak(HAFALAN.filter(o=>o.id!=h.id&&o.j==j)).slice(0,2),ops=acak([h,...lain]);let salah=0;
  layar(`Baca Apa, Ya? ${i+1}/${q.length}`,permainan,`<div class="langkah"><div class="kini-isi"><div class="saat">${ikon(h.id)}<div><h2>${j=='doa'?'Doa apa yang dibaca?':'Hadis mana yang cocok?'}</h2><p>${h.saat}</p></div></div><div class="ops">${ops.map((o,n)=>`<button class="kep" data-o="${n}"><span class="ar" lang="ar" style="font-size:24px">${o.p.slice(0,3).map(x=>x[0]).join(' ')}${o.p.length>3?' …':''}</span><span class="la">${o.p.slice(0,3).map(x=>x[1]).join(' ').replace(/- /g,'-').replace(/-$/,'')}${o.p.length>3?' …':''}</span><span class="arti" hidden>${o.n}</span></button>`).join('')}</div></div></div>`);
  let sel=0;on('[data-o]',b=>{if(sel)return;const o=ops[b.dataset.o];$('.arti',b).hidden=false;if(o==h){sel=1;b.classList.add('benar');efek('ya');if(!salah)skor++;nanti(()=>{i++;soal()},1500)}else{salah++;b.classList.remove('salah');void b.offsetWidth;b.classList.add('salah');efek('tidak')}})};soal()}
function kunang(){const q=acak(kenal(6).filter(h=>h.p.length>1)).slice(0,4);if(q.length<4)q.push(...HAFALAN.filter(h=>h.p.length>1&&!q.includes(h)).slice(0,4-q.length));let i=0,meleset=0;
 const babak=()=>{if(i>=q.length)return tamat(Math.max(3,8-meleset),meleset?`Kamu menangkap semua kunang-kunang, ${meleset} kali meleset.`:'Semua tertangkap tanpa meleset!',kunang);const h=q[i];let n=0,salah=0;const ps=[...h.p,...tekaPotongan(h,null,2)];
  layar(`Kunang-Kunang ${i+1}/${q.length}`,permainan,`<div class="langit"><div class="atas"><b>${h.n}</b><br>Tangkap sesuai urutan bacaan!<div class="toples">${h.p.map(()=>'<span></span>').join('')}</div></div>${ps.map((x,k)=>`<button class="terbang" data-i="${k}">${kiki()}<b><span class="ar" lang="ar">${x[0]}</span>${la(x[1])}</b></button>`).join('')}</div>`,{polos:1,rebana:1});
  const L=$('.langit'),el=$$('.terbang'),atas=$('.atas').offsetHeight+10,W=()=>L.clientWidth,T=()=>L.clientHeight;
  /* mulai dari petak yang berbeda supaya tidak menumpuk */
  const kol=W()>700?3:2,bar=Math.ceil(ps.length/kol),pet=acak([...Array(kol*bar).keys()]);
  const o=el.map((e,k)=>{const w=e.offsetWidth,t=e.offsetHeight,c=pet[k];return{e,w,t,cx:(c%kol+.5)*W()/kol,cy:atas+((c/kol|0)+.5)*(T()-atas)/bar,f:Math.random()*6,v:.45+Math.random()*.3}});
  let raf;const gerak=ms=>{const s=ms/1000;o.forEach(b=>{if(b.hilang)return;const ax=Math.max(8,W()/kol/2-b.w/2-4)*.9,ay=Math.max(6,(T()-atas)/bar/2-b.t/2)*.9;const x=Math.max(4,Math.min(W()-b.w-4,b.cx-b.w/2+Math.sin(s*b.v+b.f)*ax)),y=Math.max(atas,Math.min(T()-b.t-4,b.cy-b.t/2+Math.cos(s*b.v*1.3+b.f)*ay));b.e.style.transform=`translate(${x}px,${y}px)`});raf=requestAnimationFrame(gerak)};
  raf=requestAnimationFrame(gerak);bersih.push(()=>cancelAnimationFrame(raf));
  el.forEach((e,k)=>e.onclick=()=>{if(o[k].hilang||n>=h.p.length)return;if(k==n){o[k].hilang=1;e.hidden=true;const s=$$('.toples>span')[n];s.className='isi';s.innerHTML=`<span class="ar" lang="ar" style="all:unset;font:700 25px/1.7 Arab">${h.p[n][0]}</span>`;n++;salah=0;el.forEach(x=>x.classList.remove('nyala2'));efek('ya');if(n==h.p.length){percik(12);efek('lampu');nanti(()=>{i++;babak()},1300)}}
   else{meleset++;salah++;efek('tidak');e.classList.add('salah');setTimeout(()=>e.classList.remove('salah'),600);if(salah>1){el[n].classList.add('nyala2');toast(`Cari yang artinya: “${h.p[n][2]}”`)}}})};babak()}
function pasang(){const dipakai=new Set(),q=[];for(const h of [...acak(kenal(6)),...HAFALAN]){if(q.length==6)break;const a=h.p.slice(0,2).map(x=>x[0]).join(' ');if(!dipakai.has(a)&&!q.includes(h)){dipakai.add(a);q.push(h)}}
 const kartu=acak(q.flatMap(h=>[[h,0],[h,1]]));let buka=[],n=0,coba=0;
 layar('Kartu Pasangan',permainan,`<div class="langkah"><div class="kini-isi"><p class="tanya">Buka dua kartu. Cari gambar dan awal bacaannya!</p><div class="memo">${kartu.map((_,i)=>`<button data-i="${i}" aria-label="Kartu ${i+1}">${lentera(S.lt,0)}</button>`).join('')}</div></div></div>`,{rebana:1});
 on('[data-i]',b=>{const i=+b.dataset.i;if(buka.length>1||b.classList.contains('buka'))return;const[h,j]=kartu[i];b.classList.add('buka');b.innerHTML=j?`<span><span class="ar" lang="ar" style="display:block">${h.p.slice(0,2).map(x=>x[0]).join(' ')}</span>${la(h.p.slice(0,2).map(x=>x[1]).join(' ').replace(/- /g,'-').replace(/-$/,''))}</span>`:ikon(h.id);efek('ketuk');buka.push([b,h]);
  if(buka.length==2){coba++;const[[x,p1],[y,p2]]=buka;if(p1==p2){nanti(()=>{x.classList.add('cocok');y.classList.add('cocok');efek('ya');toast(p1.n);buka=[];if(++n==6)nanti(()=>tamat(coba<=10?8:coba<=15?6:4,`Semua pasangan ditemukan dalam ${coba} kali buka.`,pasang),1200)},350)}else nanti(()=>{[x,y].forEach(z=>{z.classList.remove('buka');z.innerHTML=lentera(S.lt,0)});buka=[]},1500)}})}

/* ---------- misi dan album ---------- */
function halMisi(){const m=misi();layar('Misi hari ini',kampung,`<div class="hal"><h2>Tiga misi hari ini</h2><p>Setiap misi yang selesai memberi 5 bintang. Besok misinya mulai lagi.</p>${MISI.map(([k,n,t])=>{const v=Math.min(t,m[k]||0);return`<div class="misi"><div><b>${n}</b><div class="bar"><i style="width:${v/t*100}%"></i></div></div>${v>=t?'<span class="cap">Selesai</span>':`<b>${v}/${t}</b>`}</div>`}).join('')}</div>`)}
function album(){layar('Album',kampung,`<div class="hal"><h2>Lentera pilihanku</h2><p>Kumpulkan bintang untuk membuka lentera baru. Ketuk untuk memakainya.</p><div class="album">${LENTERA.map(([n,b],i)=>`<button data-l="${i}" class="${S.lt==i?'pakai':''}">${lentera(i,S.b>=b)}<b>${n}</b><br>${S.b>=b?(S.lt==i?'Dipakai':'Terbuka'):`${b} bintang`}</button>`).join('')}</div>
 ${['doa','hadis'].map(j=>{const a=HAFALAN.filter(h=>h.j==j);return`<h2>Stiker ${j} (${a.filter(h=>hafal(h.id)).length}/${a.length})</h2><div class="album">${a.map(h=>`<button data-h="${h.id}" class="${hafal(h.id)?'':'belum'}">${ikon(h.id)}<b>${h.n}</b></button>`).join('')}</div>`}).join('')}</div>`);
 on('[data-l]',b=>{const i=+b.dataset.l;if(S.b<LENTERA[i][1])return toast(`Butuh ${LENTERA[i][1]-S.b} bintang lagi.`);S.lt=i;simpan();efek('lampu');album()});on('[data-h]',b=>hafalan(b.dataset.h))}

/* ---------- rekaman ---------- */
function perekam(k,h,sesudah){const guru=k[0]=='g';let r=null,blob=null,jam,t0;
 const tutup=()=>{clearInterval(jam);if(r){r.batal=1;r.stop()}Rekam.henti();modal.hidden=true};
 const teks=`<p class="ar" lang="ar" style="font-size:30px">${guru?arab(h):''}</p>${guru?`<p class="la">${latin(h)}</p>`:''}`;
 const awal=pesan=>{dialog(`<h2>${guru?'Rekam contoh suara':'Rekam suaraku'}</h2><p>${pesan||(guru?'Minta Ayah, Ibu, atau guru mengaji membacakannya. Anak bisa mendengarkannya kapan saja.':'Ketuk mikrofon, lalu baca hafalanmu.')}</p>${teks}<button class="rek" id="rk" style="color:#fff" aria-label="Mulai merekam">${ic('mik')}</button>${guru?'<label class="btn p s">Pilih berkas suara<input type="file" accept="audio/*" id="bf" style="position:absolute;opacity:0;width:1px;height:1px"></label>':''}<button class="btn p s" id="tt">Tutup</button>`,false);
  M('#tt').onclick=tutup;M('#rk').onclick=mulai;if(guru)M('#bf').onchange=e=>{blob=e.target.files[0];if(blob){if(blob.size>8e6)return awal('Berkasnya terlalu besar. Pilih yang di bawah 8 MB.');jadi()}}};
 const mulai=async()=>{Bunyi.rebana(0);M('#rk').disabled=true;let q;try{q=await Rekam.mulai()}catch(e){return awal(e.name=='NotAllowedError'?'Mikrofon belum diizinkan. Buka pengaturan browser untuk situs ini, lalu izinkan mikrofon.':'Mikrofon tidak bisa dipakai di perangkat ini.')}
  if(modal.hidden){q.stop();return}r=q;t0=Date.now();dialog(`<h2>Sedang merekam</h2>${teks}<button class="rek jalan2" id="rk" style="color:#fff" aria-label="Berhenti merekam">${ic('stop')}</button><p id="dt">0 detik</p>`,false);
  jam=setInterval(()=>{const d=Math.floor((Date.now()-t0)/1000);const e=M('#dt');if(e)e.textContent=d+' detik';if(d>=60)r&&r.stop()},250);M('#rk').onclick=()=>r.stop();
  blob=await q.hasil;clearInterval(jam);if(q.batal)return;r=null;blob.size?jadi():awal('Rekamannya kosong. Coba lagi.')};
 const jadi=async()=>{try{await Rekam.simpan(k,blob)}catch(e){return awal('Rekaman gagal disimpan. Mungkin penyimpanan perangkat penuh.')}
  dialog(`<h2>Rekaman tersimpan</h2><p>Dengarkan dulu, sudah jelas atau belum?</p><button class="btn k" id="dg">${ic('bunyi')}Dengarkan</button><div class="baris tengah"><button class="btn p s" id="ul">Rekam ulang</button><button class="btn h s" id="ok">Pakai ini</button></div>`,false);
  M('#dg').onclick=()=>Rekam.putar(k).catch(()=>toast('Berkas ini tidak bisa diputar.'));M('#ul').onclick=()=>{Rekam.henti();awal()};M('#ok').onclick=()=>{tutup();sesudah()}};
 awal()}

/* ---------- orang tua ---------- */
function ortu(){const n=HAFALAN.filter(h=>hafal(h.id)).length,sak=(k,a,b)=>`<button class="set" role="switch" aria-checked="${!!S.set[k]}" data-s="${k}"><span>${a}<small>${b}</small></span><i class="sak"></i></button>`;
 layar('Orang Tua',kampung,`<div class="hal"><h2>${n} dari ${HAFALAN.length} sudah hafal</h2><p>Hafalan yang sudah disetor diulang setelah 1, 3, 7, 14, lalu 30 hari supaya tetap diingat.</p>
 <section><h2>Rekam contoh dan uji hafalan</h2><p>Aplikasi ini tidak memakai suara mesin karena sering salah melafalkan bahasa Arab. Rekam suara Anda atau guru mengaji sekali saja, lalu anak bisa mendengarkannya di langkah “Baca”. Rekaman hanya tersimpan di perangkat ini dan tidak dikirim ke mana pun. Ketuk “Lulus” setelah anak membacakannya di depan Anda.</p>
 ${TEMPAT.map(t=>`<h3 style="margin-top:18px">${t.n}</h3><div class="tabel">${isiT(t.id).map(h=>{const s=lihat(h.id),g=Rekam.ada('g:'+h.id);return`<div>${ikon(h.id)}<div class="nm"><b>${h.n}</b><small>${hafal(h.id)?'Sudah disetor':s.s?`Langkah ${s.s} dari 5`:'Belum mulai'} · ${h.s}</small></div>${g?`<button class="btn p s" data-dg="${h.id}" aria-label="Putar contoh ${h.n}">${ic('bunyi')}</button><button class="btn p s" data-hp="${h.id}" aria-label="Hapus contoh ${h.n}">${ic('buang')}</button>`:''}<button class="btn p s" data-rk="${h.id}">${ic('mik')}${g?'Ganti':'Rekam'}</button><button class="btn ${s.u?'h':'p'} s" data-uj="${h.id}" aria-pressed="${!!s.u}">${s.u?ic('cek'):''}Lulus</button></div>`}).join('')}</div>`).join('')}</section>
 <section><h2>Pengaturan</h2>${sak('latin','Tampilkan bacaan latin','Matikan kalau anak sudah lancar membaca huruf Arab.')+sak('rebana','Irama rebana','Hanya di kampung dan permainan, tidak pernah saat membaca.')+sak('efek','Bunyi denting','Bunyi saat jawaban benar atau salah.')}
 <div class="set"><span>Kecepatan “Ikuti cahaya”</span>${[['Pelan',.7],['Sedang',1],['Cepat',1.4]].map(([a,v])=>`<button class="btn ${S.set.tempo==v?'h':'p'} s" data-tp="${v}" aria-pressed="${S.set.tempo==v}">${a}</button>`).join('')}</div></section>
 <section><h2>Sumber bacaan</h2><p>Teks Arab beserta harakatnya dicocokkan satu per satu dengan kitab hadis dan Al-Qur’an digital. Nomor hadis Muslim memakai penomoran Muhammad Fuad Abdul Baqi. Arti ditulis ulang dengan bahasa sederhana. Bacaan bisa sedikit berbeda dari buku sekolah, jadi ikuti guru anak bila berbeda.</p>
 <p style="margin-top:10px"><b>Perlu diketahui:</b> doa sebelum makan (“Allāhumma bārik lanā…”) bersumber dari ucapan tabiin, dan doa sesudah makan dinilai lemah sanadnya oleh sebagian ulama. Keduanya tetap dimuat karena umum diajarkan di sekolah.</p>
 <p style="margin-top:10px"><b>Huruf latin:</b> ṡ = ts, ḥ = h dari tenggorokan, ż = dz, ṣ = sh tebal, ḍ = dh tebal, ṭ = th tebal, ẓ = zh tebal, ‘ = ain. Garis di atas huruf (ā, ī, ū) dibaca panjang. Akhir bacaan ditulis seperti saat berhenti.</p></section>
 <section><h2>Mulai dari awal</h2><p>Menghapus bintang dan kemajuan hafalan. Rekaman suara tidak ikut terhapus.</p><button class="btn p s" id="rs" style="margin-top:12px">Hapus kemajuan</button></section></div>`);
 const g=$('.gulir'),tetap=()=>{const y=g.scrollTop;ortu();$('.gulir').scrollTop=y};
 on('[data-s]',b=>{S.set[b.dataset.s]=!S.set[b.dataset.s];simpan();tetap()});on('[data-tp]',b=>{S.set.tempo=+b.dataset.tp;simpan();tetap()});
 on('[data-rk]',b=>perekam('g:'+b.dataset.rk,H[b.dataset.rk],tetap));on('[data-dg]',b=>Rekam.putar('g:'+b.dataset.dg).catch(()=>toast('Rekaman tidak bisa diputar.')));
 on('[data-hp]',b=>{const h=H[b.dataset.hp];dialog(`<h2>Hapus contoh suara?</h2><p>Rekaman “${h.n}” akan hilang dari perangkat ini.</p><div class="baris tengah"><button class="btn p s" id="x2">Batal</button><button class="btn s" id="x1">Hapus</button></div>`);M('#x2').onclick=()=>modal.hidden=true;M('#x1').onclick=async()=>{await Rekam.hapus('g:'+h.id);tetap()}});
 on('[data-uj]',b=>{const s=st(b.dataset.uj);s.u=s.u?0:1;if(s.u&&s.s<5){s.s=5;s.l=1;s.d=hari()+1}simpan();tetap();if(s.u)toast('Dicatat: lulus diuji.')});
 on('#rs',()=>{dialog(`<h2>Hapus semua kemajuan?</h2><p>${S.b} bintang dan ${n} hafalan akan kembali ke nol.</p><div class="baris tengah"><button class="btn p s" id="x2">Batal</button><button class="btn s" id="x1">Ya, hapus</button></div>`);M('#x2').onclick=()=>modal.hidden=true;M('#x1').onclick=()=>{S.it={};S.b=0;S.lt=0;S.misi={};simpan();kampung()}})}

document.addEventListener('pointerdown',()=>Bunyi.siap(),{passive:true});
document.addEventListener('visibilitychange',()=>{Bunyi.jeda(document.hidden);if(document.hidden)Rekam.henti()});
Rekam.muat().finally(kampung);
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
