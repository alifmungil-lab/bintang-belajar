// Dasar aplikasi dan semua kegiatan merawat
const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-satwa-v1',HSTIK=60,NHARI=5;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],jml=a=>a.reduce((s,x)=>s+x,0);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),besar=s=>s[0].toUpperCase()+s.slice(1),kecil=s=>s[0].toLowerCase()+s.slice(1);
// hw: {kucing:{n,w,bt:[bintang tiap hari],a:aksesori,bk:[buku harian]}}
let S={hati:0,hw:{},akt:'',st:[],punya:{},aks:{pita:1},h:{dinding:0,lantai:0,jendela:0,karpet:0,pojok:0},foto:[],sk:{},hist:{},har:null,cap:0,best:0,buka:false,siap:{}};
try{const o=JSON.parse(localStorage.getItem(LS)||'{}');Object.assign(S,o,{h:{...S.h,...o.h},aks:{pita:1,...o.aks}})}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},B=null;
const nanti=(f,ms)=>{const g=GEN;setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;B=null;tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2800)}
function confetti(){for(let i=0;i<24;i++){const s=document.createElement('div');s.className='conf';s.innerHTML=i%3?`<i style="background:${pick(['#ef2f5f','#4d7cf3','#1f9a5a','#ffb31f','#8d6bd6'])}"></i>`:HATI;s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,lebar){$('#modal').innerHTML=`<div class="win ${lebar?'lebar':''}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const gerak=(e,k,o)=>e?.animate&&e.animate(k,o);
const LOMPAT=[{transform:'none'},{transform:'translateY(-30px) scale(.97,1.04)'},{transform:'translateY(0) scale(1.04,.95)'},{transform:'translateY(-14px)'},{transform:'none'}],lompat=e=>gerak(e,LOMPAT,{duration:620,easing:'ease-out'});
const bint=(n,k=3)=>`<span class="bt" role="img" aria-label="${n} dari ${k} bintang"><b>${'★'.repeat(n)}</b>${'★'.repeat(k-n)}</span>`;
const tombol=(id,t,c='')=>`<button class="btn ${c}" id="${id}">${t}</button>`;

// ---------- kemajuan ----------
const P_=k=>S.hw[k],hariKe=k=>(P_(k)?.bt||[]).filter(Boolean).length,umur=k=>{const n=hariKe(k);return n>=NHARI?2:n>=2?1:0};
const gmb=(k,m='biasa',x={})=>satwa(k,{m,w:P_(k)?.w||0,u:umur(k),a:P_(k)?.a||'',...x});
const nm=k=>esc(P_(k)?.n||JENIS[k].j);
const slot=()=>S.buka?8:Math.min(8,3+URUT.filter(k=>hariKe(k)>=3).length),terbuka=k=>!!S.hw[k]||URUT.indexOf(k)<slot();
const stat=()=>S.hist[hari()]=S.hist[hari()]||{ok:0,no:0,rawat:0};
const bin=(k,ok)=>{const v=S.sk[k]=S.sk[k]||[0,0];v[ok?0:1]++;if(v[0]+v[1]>24){v[0]*=.75;v[1]*=.75}stat()[ok?'ok':'no']++};
function dapat(n){S.hati+=n;const k=$('#kn');if(k)k.textContent=S.hati}
function misi(){const d=hari();if(!S.har||S.har.d!==d){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;S.har={d,ids:['rawat',n%2?'tepat':'elus',['jam','foto','bola'][(n>>>3)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala ----------
function kepala(judul,back,tengah=''){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1>${tengah}<span class="pill" role="img" aria-label="${S.hati} hati">${HATI}<span id="kn">${S.hati}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><div class="row mid">${tombol('tt','Selesai','g')}</div>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- alur satu hari ----------
const RENCANA=[['kartu','siapkan','makan','kejar'],['kali','kandang','isyarat:0','mandi','umpet'],['piring','bagi','isyarat:1','jadwal','kejar'],['periksa','susun','kandang','bijak','umpet'],['mandi','isyarat:2','sisa','fakta','bijak']];
const JUDUL=['Berkenalan','Makan dan mandi','Jadwal rawat','Ke dokter hewan','Sahabat sejati'];
const LAGUHARI=['makan','mandi','koplo','dokter','lari'];
// kalimat buku harian: [yang dilakukan hari itu]
const TULIS={kartu:'membaca kartu rawat {n}',siapkan:'menyiapkan perlengkapan {n}',makan:'memilih makanan yang aman untuk {n}',kejar:'bermain kejar-kejaran dengan {n}',kali:'menghitung jatah makan {n}',kandang:'membersihkan rumah {n}',isyarat:'belajar arti gerakan tubuh {n}',mandi:'membersihkan badan {n}',umpet:'bermain petak umpet dengan {n}',piring:'membagi makanan {n} ke tiga piring',bagi:'menghitung persediaan makanan {n}',jadwal:'menyusun jadwal merawat {n}',periksa:'memeriksa kesehatan {n}',susun:'menghitung makanan {n} untuk beberapa hari',bijak:'mengambil keputusan yang bijak untuk {n}',sisa:'membagi makanan {n} dan menghitung sisanya',fakta:'menebak fakta tentang {n}'};
const tulis=(k,id)=>k==='ikan'&&id==='mandi'?'membersihkan akuarium {n}':TULIS[id];
const isi_=s=>s.replace(/\{n\}/g,nm(B.k));
function rawat(k,h){mood(LAGUHARI[h]);const L=RENCANA[h].map(x=>x.split(':'));if(k==='ikan'){const i=L.findIndex(x=>x[0]==='mandi');if(i>=0)L.splice(i+1,0,['air'])}L.push(['harian']);
  B={k,h,J:JENIS[k],L,i:-1,miss:0,coba:0,dapat:0};
  app.innerHTML=`<div class="mkn ${latarKelas()}"><div class="bilang"><div class="dudu" id="dd"></div><div class="balon"><p id="kt"></p><button class="suara" id="sr" aria-label="Bacakan">🔊</button></div></div><div class="kerja" id="kj"></div><div id="hl"></div><div class="aksi" id="ak"></div></div>`;
  on('#sr',()=>baca(B.ucap));lanjut()}
function kepalaRawat(){kepala(`${nm(B.k)}, hari ke-${B.h+1}`,()=>{modal('<h2>Berhenti dulu?</h2><p>Hari ini harus dimulai lagi nanti. Hati yang sudah kamu dapat tetap aman.</p><div class="row mid">'+tombol('ya','Ya, berhenti','w')+tombol('tdk','Lanjut merawat','g')+'</div>');on('#ya',()=>pindah(beranda));on('#tdk',tutup)},
  `<span class="titik" role="img" aria-label="Kegiatan ${B.i+1} dari ${B.L.length}">${B.L.map((_,i)=>`<i class="${i<B.i?'d':i===B.i?'k':''}"></i>`).join('')}</span>`)}
let mB='biasa';
function dudu(m){const e=$('#dd');mB=m;if(e)e.innerHTML=gmb(B.k,m,{besar:true});const g=$('#pet');if(g)g.innerHTML=gmb(B.k,m,{o:B.polos,besar:true})}
function kata(t,suara=true){t=isi_(t);B.ucap=t;$('#kt').innerHTML=t;if(suara)baca(t)}
function bantuan(h,akhir){const e=$('#hl');e.innerHTML=`<div class="help ${akhir?'akhir':''}"><div>${h}</div><button class="suara" aria-label="Bacakan bantuan">🔊</button></div>`;e.querySelector('button').onclick=()=>baca(h)}
function goyang(e){if(!e)return;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}
function salah(k,h,e){if(B.kunci)return;if(!B.coba)bin(k,false);B.coba++;B.miss++;sfx('no');dudu('bingung');const c=B.coba,i=B.i;nanti(()=>{if(B&&B.coba===c&&B.i===i&&!B.kunci)dudu('biasa')},1400);goyang(e||$('#kj'));if(h)bantuan(isi_(typeof h==='function'?h(B.coba>1):h),B.coba>1);save()}
// selesai satu bagian; f = bagian berikutnya di kegiatan yang sama
function benar(k,pesan,f,ms=1300){if(B.kunci)return;B.kunci=true;const awal=!B.coba;if(k){if(awal){bin(k,true);catat('tepat')}const u=awal?4:2;B.dapat+=u;dapat(u)}else{B.dapat+=3;dapat(3)}
  sfx('ok');dudu('senang');lompat($('#dd'));$('#hl').innerHTML='';document.querySelectorAll('#ak button').forEach(b=>b.disabled=true);if(pesan)kata(pesan);save();
  const mulai=Date.now(),cek=()=>{const bic=window.speechSynthesis&&speechSynthesis.speaking;if(bic&&Date.now()-mulai<8000)return nanti(cek,250);bersih();if(f)f();else lanjut()};nanti(cek,ms)}
function bersih(){B.kunci=false;B.coba=0;B.polos=false;$('#hl').innerHTML='';$('#ak').innerHTML='';$('#kj').className='kerja';$('#kj').innerHTML='';$('#dd').hidden=false;dudu('biasa');gerak($('#kj'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:260})}
function lanjut(){B.i++;bersih();kepalaRawat();const [n,...a]=B.L[B.i];KEG[n](...a)}
// pilihan jawaban; L[0] selalu yang benar
function pilih(L,k,bantu,pesan,f,kls='kt'){const ans=L[0];$('#ak').innerHTML=`<div class="opsi ${kls}">${shuffle(L).map(x=>`<button>${isi_(String(x))}</button>`).join('')}</div>`;const A=isi_(String(ans));
  document.querySelectorAll('#ak button').forEach(b=>b.onclick=()=>{if(B.kunci||b.classList.contains('bad'))return;if(b.innerHTML===A||b.textContent===(()=>{const d=document.createElement('i');d.innerHTML=A;return d.textContent})()){b.classList.add('ok');benar(k,pesan,f)}else{b.classList.add('bad');salah(k,bantu,b)}})}
const petBesar=(m='biasa',x='')=>{$('#kj').innerHTML=`<div class="pbesar" id="pet">${gmb(B.k,m,{o:B.polos,besar:true})}</div>${x}`;$('#dd').hidden=true};

const KEG={
 kartu(){const J=B.J;kata('Halo! Ayo baca kartu rawatku dulu supaya kamu tahu cara merawatku.');$('#kj').innerHTML=kartuRawat(B.k);$('#ak').innerHTML=`<div class="row mid">${tombol('bc','🔊 Bacakan','w')}${tombol('ok','Sudah kubaca!','g')}</div>`;
  on('#bc',()=>baca(J.kartu));on('#ok',()=>{bersih();let i=0;const Q=J.tanya,t=()=>{const [q,...o]=Q[i];kata(q);$('#kj').innerHTML=`<div class="row mid">${tombol('lk','📇 Lihat kartu lagi','w s')}</div><div class="pbesar kecil" id="pet">${gmb(B.k,'biasa',{besar:true})}</div>`;$('#dd').hidden=true;
    on('#lk',()=>{modal(kartuRawat(B.k)+`<div class="row mid">${tombol('x','Tutup','g')}</div>`,1);on('#x',tutup)});
    pilih(o,'baca',z=>z?`Jawabannya ada di kartu: <b>${o[0]}</b>.`:'Buka lagi kartunya dan cari kalimat yang cocok.','Betul! '+o[0]+'.',++i<Q.length?t:null)};t()})},
 siapkan(){const J=B.J,bt=shuffle(Object.keys(J.butuh)).slice(0,4),no=shuffle([...LAINNYA,...(B.k==='ikan'?['sabun','sikat']:['akuarium'])]).slice(0,4);kata(`Pilih ${bt.length} barang yang kubutuhkan di rumah baruku!`);
  rak(shuffle([...bt,...no]),x=>bt.includes(x),bt.length,x=>J.butuh[x],x=>x==='sabun'?'Sabun berbahaya untuk ikan.':x==='akuarium'?'Akuarium berisi air. Aku tidak hidup di dalam air.':`${besar(nmk(x))} berguna untuk manusia, bukan untukku.`,'rawat','Rumahku lengkap! Terima kasih!')},
 makan(){const J=B.J,ok=shuffle([...J.harian,...J.kadang]).slice(0,4),no=shuffle(J.jangan).slice(0,4);kata(`Aku lapar! Pilih ${ok.length} makanan yang aman untukku.`);
  rak(shuffle([...ok,...no]),x=>ok.includes(x),ok.length,x=>J.harian.includes(x)?`${nmb(x)} boleh kumakan setiap hari.`:`${nmb(x)} enak, tetapi sesekali saja.`,x=>ALASAN[x],'rawat','Nyam, nyam! Perutku kenyang.',true)},
 // jatah makan = mangkuk x sendok
 kali(){const [u,a,b]=B.J.tak,n=ri(a,b),m=ri(2,3)+(a<4?1:0);let v=Array(m).fill(0);kata(`Setiap kali makan, aku butuh <b>${n} ${u}</b>. Isi ${m} mangkuk sama banyak untuk ${m} kali makan!`);
  const gb=()=>{$('#kj').innerHTML=`<div class="mgk">${v.map((x,i)=>`<div><button data-i="${i}" aria-label="Tambah ke mangkuk ${i+1}"><span class="isi">${'<i></i>'.repeat(x)}</span><svg viewBox="0 46 100 48" aria-hidden="true">${mangkuk(['#ef4d83','#4d7cf3','#1f9a5a','#ffb31f'][i])}</svg></button><div class="row mid"><button class="btn w bulat" data-k="${i}" aria-label="Kurangi mangkuk ${i+1}">−</button><b>${x}</b><button class="btn w bulat" data-i="${i}" aria-label="Tambah mangkuk ${i+1}">+</button></div></div>`).join('')}</div>`;
   document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(B.kunci)return;const i=+b.dataset.i;if(v[i]>=10)return;v[i]++;doremi(v[i]-1);gb()});document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k;if(B.kunci||!v[i])return;v[i]--;sfx('taruh');gb()})};gb();
  $('#ak').innerHTML=tombol('ok','Sudah pas!','g');on('#ok',()=>{const i=v.findIndex(x=>x!==n);if(i>=0)return salah('hitung',z=>z?`Mangkuk ke-${i+1} berisi ${v[i]}. Seharusnya <b>${n} ${u}</b>.`:`Setiap mangkuk harus berisi ${n} ${u}. Hitung lagi, ya.`);
   benar('hitung','Isinya sama banyak!',()=>{const h=n*m;kata(`Ada ${m} mangkuk. Tiap mangkuk berisi ${n} ${u}. Berapa semuanya?`);$('#kj').innerHTML=`<div class="papan hit">${m} × ${n} = <span class="kos">?</span></div>`;
    pilih([h,...lainA(h,[h+n,h-n,m+n,h+1])],'hitung',z=>z?`${Array(m).fill(n).join(' + ')} = <b>${h}</b>`:`${m} × ${n} artinya ${n} dijumlahkan ${m} kali.`,`${m} × ${n} = ${h} ${u}. Pas untukku!`,null,'')},900)})},
 bagi(){const [u,a,b]=B.J.tak,n=Math.max(2,ri(a,b)),h=ri(4,9),t=n*h;kata(`Persediaanku tinggal <b>${t} ${u}</b>. Setiap hari aku makan <b>${n} ${u}</b>. Cukup untuk berapa hari?`);
  $('#kj').innerHTML=`<div class="papan hit">${t} : ${n} = <span class="kos">?</span></div>`;
  pilih([h,...lainA(h,[h+1,h-1,h+2,n])].map(x=>x+' hari'),'hitung',z=>`<div class="kel">${Array(z?h:Math.min(3,h)).fill(0).map((_,i)=>`<span>Hari ${i+1}<br>${'<i></i>'.repeat(n)}</span>`).join('')}${z?'':'<span>…</span>'}</div>${z?`Ada <b>${h}</b> kelompok, karena ${h} × ${n} = ${t}.`:`Berapa kali ${n} supaya menjadi ${t}?`}`,`Cukup untuk ${h} hari, karena ${h} × ${n} = ${t}.`,null,'')},
 susun(){const u=B.J.tak[0],a=ri(12,38),b=ri(3,7),h=a*b,p=Math.floor(a/10)*10,s=a%10;kata(`Aku dan teman-temanku di penitipan makan <b>${a} ${u}</b> setiap hari. Berapa untuk <b>${b} hari</b>?`);
  $('#kj').innerHTML=`<div class="papan hit">${a} × ${b} = <span class="kos">?</span></div>`;
  pilih([h,...lainA(h,[h+10,h-10,p*b+s,h+b,h-b])],'hitung',z=>s?`Uraikan dulu: ${p} × ${b} = ${z?`<b>${p*b}</b>`:'…'} dan ${s} × ${b} = ${z?`<b>${s*b}</b>`:'…'}. Lalu jumlahkan${z?`: ${p*b} + ${s*b} = <b>${h}</b>`:''}.`:`Hitung ${p/10} × ${b} = ${p/10*b}, lalu tambahkan satu nol di belakangnya.`,`${a} × ${b} = ${h}. Makanannya siap!`,null,'')},
 sisa(){const u=B.J.tak[0],n=ri(3,6),h=ri(4,8),s=ri(1,n-1),t=n*h+s;kata(`Ada <b>${t} ${u}</b> makanan. Sehari habis <b>${n} ${u}</b>. Cukup untuk berapa hari, dan berapa sisanya?`);
  $('#kj').innerHTML=`<div class="papan hit">${t} : ${n} = <span class="kos">?</span></div>`;
  pilih([`${h} hari, sisa ${s}`,`${h+1} hari, sisa ${s}`,`${h} hari, sisa ${s===n-1?s-1:s+1}`],'hitung',z=>z?`${h} × ${n} = ${h*n}. Lalu ${t} − ${h*n} = <b>${s}</b>.`:`Cari perkalian ${n} yang paling dekat dengan ${t}, tetapi tidak lebih.`,`${h} hari, sisa ${s} ${u}. Simpan sisanya untuk besok!`,null)},
 kandang(){const ik=B.k==='ikan',kot=shuffle(ik?['lumut','sisa','layu','lumut','sisa']:['kotoran','sisa','layu','rontok','kotoran']),jaga=ik?['kastel','batu','kerang','karang']:shuffle([B.J.main,...Object.keys(B.J.butuh)].filter((x,i,a)=>a.indexOf(x)===i&&!['kandang','panggung','rumput','kering','cacing','sawi'].includes(x))).slice(0,4),T=shuffle([...kot.map(x=>[x,1]),...jaga.map(x=>[x,0])]);let n=0;
  kata(`Rumahku berantakan! Ketuk ${kot.length} benda yang harus dibuang. Barang yang masih dipakai jangan dibuang, ya.`);
  $('#kj').innerHTML=`<div class="berantak ${ik?'laut':''}">${T.map(([x,k],i)=>`<button data-i="${i}" style="--r:${ri(-14,14)}deg;--y:${ri(-14,14)}px" aria-label="${nmb(x)}">${brg(x)}</button>`).join('')}<div class="tong">${brg('tongsampah')}</div></div>`;
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(B.kunci||b.dataset.x)return;const [x,k]=T[b.dataset.i];if(!k)return salah('rawat',`${nmb(x)} masih ${n_('dipakai','dibutuhkan')}. Cari yang kotor atau busuk.`,b);b.dataset.x=1;const r=b.getBoundingClientRect(),t=$('.tong').getBoundingClientRect();sfx('ambil');gerak(b,[{transform:'none'},{transform:`translate(${t.x-r.x}px,${t.y-r.y-40}px) scale(.3)`,opacity:.3}],{duration:430,easing:'ease-in'});setTimeout(()=>b.style.visibility='hidden',410);nanti(()=>gerak($('.tong'),LOMPAT,{duration:300}),400);
   if(++n===kot.length)nanti(()=>benar('rawat','Rumahku bersih dan segar!',cuci),500)})},
 mandi(){const M=B.J.mandi;petBesar('bingung');kata(M.t);pilih([M.b,...M.s],'rawat',z=>z?`${M.k} Pilih: <b>${kecil(M.b)}</b>.`:M.k,M.k,gosok)},
 air(){let t=100,isi=false;const gb=()=>{$('#kj').innerHTML=`<div class="tangki"><div class="airnya" style="height:${t*.82}%"></div><div class="ikn">${gmb('ikan',mB,{o:true})}</div>${[25,50,75,100].map(x=>`<span style="bottom:${x*.82}%">${x===100?'penuh':x/25+'/4'}</span>`).join('')}</div>`};
  kata('Airnya agak keruh. Keluarkan <b>seperempat</b> airnya!');gb();$('#ak').innerHTML=`<div class="row mid">${tombol('kr','Keluarkan air','b')}${tombol('tb','Tambah air','w')}${tombol('ok','Sudah pas!','g')}</div>`;
  on('#kr',()=>{if(B.kunci||isi)return;t=Math.max(25,t-12.5);sfx('tuang');gb()});on('#tb',()=>{if(B.kunci||isi)return;t=Math.min(100,t+12.5);sfx('tuang');gb()});
  on('#ok',()=>{if(t!==75)return salah('hitung',z=>t===100?'Airnya masih penuh. Keluarkan dulu sebagian.':t<75?'Terlalu banyak yang keluar. Aku bisa kaget! Tambah lagi airnya.':z?'Turunkan air sampai garis <b>3/4</b>.':'Seperempat artinya satu dari empat bagian. Kalau 1 bagian keluar, tersisa 3 bagian.');
   isi=true;benar('hitung','Pas! Seperempat keluar, tersisa tiga perempat. Sekarang diisi air bersih yang sudah aman.',()=>{t=100;gb();sfx('tuang');dudu('senang');nanti(()=>benar('','Ah, segar sekali!'),900)})})},
 isyarat(i){const Y=B.J.isy[+i];petBesar(Y.m);if(Y.m==='takut')gerak($('#pet'),[...Array(8)].map((_,j)=>({transform:`translateX(${j%2?5:-5}px)`})),{duration:700});else if(Y.m==='senang')lompat($('#pet'));
  const q=isi_(Y.t);kata(`${q} Apa artinya?`);pilih(Y.a,'isyarat',z=>z?`${Y.k} Jadi, artinya <b>${kecil(Y.a[0])}</b>.`:'Bayangkan kamu adalah hewan itu. Apa yang sedang kamu rasakan?',Y.a[0]+'.',()=>{petBesar(Y.m);kata(`${Y.a[0]}. Apa yang sebaiknya kamu lakukan?`);pilih(Y.b,'isyarat',z=>z?`Yang paling baik: <b>${kecil(Y.b[0])}</b>.`:'Pilih yang membuat hewan merasa aman.',Y.k)})},
 piring(){const J=B.J,K=shuffle([...shuffle(J.harian).slice(0,2).map(x=>[x,0]),...shuffle(J.kadang).slice(0,2).map(x=>[x,1]),...shuffle(J.jangan).slice(0,2).map(x=>[x,2])]);
  pilah('Masukkan setiap makanan ke piring yang tepat!',K.map(([x,b])=>({h:`<div class="gk">${brg(x)}</div><b>${nmb(x)}</b>`,i:brg(x),b,ya:nmb(x),s:b===2?ALASAN[x]:b?`${nmb(x)} boleh dimakan, tetapi jangan terlalu sering.`:`${nmb(x)} adalah makanan utamaku.`})),['Setiap hari','Sesekali','Jangan'],'rawat','Hebat! Kamu hafal makananku.')},
 jadwal(){const J=B.J.jadwal,K=shuffle([...J.h.map(x=>[x,0]),...J.m.map(x=>[x,1]),...J.b.map(x=>[x,2])]);
  pilah('Bantu menyusun jadwalku. Seberapa sering tugas ini dikerjakan?',K.map(([x,b])=>({h:`<b class="tg">${x}</b>`,i:'✓',b,ya:x,s:['Tugas ini penting untuk kesehatanku setiap hari.','Tugas ini cukup seminggu sekali.','Tugas ini cukup beberapa bulan sekali, bersama orang dewasa.'][b]})),['Setiap hari','Setiap minggu','Beberapa bulan sekali'],'jadwal','Jadwalnya rapi! Kamu perawat yang hebat.')},
 periksa(){const [sat,ds,[ak,d]]=B.J.ukur,f=sat==='sentimeter'||sat==='kilogram'?1:sat==='gram'&&d>=20?10:1,g=()=>ri(1,Math.ceil(d/f)+1)*f,a=[ds];for(let i=0;i<3;i++)a.push(a[i]+g());const mx=a[3]*1.12,mn=ds>20?ds*.75:0,sl=a[3]-a[2];
  kata(`Dokter hewan akan memeriksaku. ${ak} dulu! Berapa ${sat} aku bertambah dari minggu ke-3 ke minggu ke-4?`);
  $('#kj').innerHTML=`<div class="papan grafik"><b>${sat==='sentimeter'?'Panjang':'Berat'} ${nm(B.k)} (${sat})</b><div class="btg">${a.map((x,i)=>`<div><b>${x}</b><i style="height:${Math.round(100*(x-mn)/(mx-mn))}%" class="${i>1?'on':''}"></i><span>Minggu ${i+1}</span></div>`).join('')}</div></div>`;
  pilih([sl,...lainA(sl,[sl+f,sl+2*f,a[2]-a[1],sl>f?sl-f:sl+3*f,a[3]-a[0]])].map(x=>`${x} ${sat}`),'hitung',z=>z?`${a[3]} − ${a[2]} = <b>${sl}</b>`:`Kurangkan angka minggu ke-4 dengan angka minggu ke-3.`,`Betul, bertambah ${sl} ${sat}. Aku tumbuh!`,()=>{
   const n=ri(6,10);let main=false;petBesar('biasa',`<div class="jantung" id="jt">${HATI}</div>`);kata('Sekarang dengarkan jantungku. Ketuk stetoskop, lalu hitung detaknya!');$('#ak').innerHTML=`<button class="btn w stet" id="st">${brg('stetoskop')}Dengarkan</button><div id="jw"></div>`;
   on('#st',()=>{if(main||B.kunci)return;main=true;let i=0;const t=()=>{if(i++<n){detak();gerak($('#jt'),[{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:380});nanti(t,720)}else{main=false;if(!$('#jw').innerHTML){const O=[n,...lainA(n,[n+1,n-1,n+2])].sort((a,b)=>a-b);$('#jw').innerHTML=`<div class="opsi">${O.map(x=>`<button data-v="${x}">${x} kali</button>`).join('')}</div>`;document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(main)return toast('Dengarkan dulu sampai selesai, ya.');if(+b.dataset.v===n){b.classList.add('ok');benar('hitung',`${n} detak. Jantungku kuat!`,sehat)}else salah('hitung',z=>z?`Jawabannya <b>${n} kali</b>. Coba dengarkan lagi sambil menghitung.`:'Ketuk “Dengarkan” sekali lagi dan hitung pelan-pelan.',b)})}}};t()})},'')},
 bijak(){B.J.bj=B.J.bj||shuffle(BIJAK);const [q,o,k]=B.J.bj[0];B.J.bj.push(B.J.bj.shift());petBesar('bingung');kata(q.endsWith('?')?q:q+' Apa yang kamu lakukan?');pilih(o,'tanggung',z=>z?`${k} Pilih: <b>${kecil(o[0])}</b>.`:'Pikirkan: pilihan mana yang membuat semua aman dan bahagia?',k)},
 fakta(){const F=shuffle(B.J.fakta).slice(0,4);let i=0;const t=()=>{const [q,y,a]=F[i++];petBesar('biasa');kata(`Benar atau salah? <b>${q}</b>`);pilih([y?'👍 Benar':'👎 Salah',y?'👎 Salah':'👍 Benar'],'baca',y?'Kalimat itu benar, lho! Ingat baik-baik, ya.':a,y?'Betul sekali!':`Betul, itu salah. ${a}`,i<F.length?t:null,'dua')};t()},
 kejar(){arena()},umpet(){petak(0)},
 harian(){const L=B.L.slice(0,-1).map(x=>x[0]).filter(x=>x!=='air'),b=pick(L),sm=Object.keys(TULIS).filter(x=>!L.includes(x));kata('Waktunya menulis buku harian! Kalimat mana yang <b>benar terjadi</b> hari ini?');$('#kj').innerHTML=`<div class="bukub"><b>Buku Harian ${nm(B.k)}</b><p>Hari ini aku <span class="kos">. . . . . . .</span></p></div>`;
  pilih([b,...shuffle(sm).slice(0,2)].map(x=>besar(tulis(B.k,x))+'.'),'baca',z=>z?`Hari ini kamu <b>${isi_(tulis(B.k,b))}</b>.`:'Ingat-ingat kegiatanmu dari awal sampai akhir hari ini.','Buku harianmu sudah terisi.',usai)}
};
const n_=(a,b)=>Math.random()<.5?a:b;
const lainA=(h,L)=>[...new Set(shuffle(L).concat([h+1,h+2,h+3,h+4]))].filter(x=>x>0&&x!==h).slice(0,3);
const kartuRawat=k=>`<div class="kartu"><div class="fk" style="background:${JENIS[k].wrn}">${S.hw[k]?gmb(k,'senang'):satwa(k,{m:'senang'})}</div><div><h2>Kartu Rawat ${JENIS[k].j}</h2><p>${JENIS[k].kartu}</p></div></div>`;
// rak: ketuk semua yang cocok
function rak(L,cek,n,ya,tdk,sk,akhir,makan){let d=0,tm;$('#kj').innerHTML=`<div class="rak">${L.map((x,i)=>`<button data-i="${i}"><span>${brg(x)}</span>${nmb(x)}</button>`).join('')}</div>`;$('#ak').innerHTML=`<div class="hitn" id="hn">0 dari ${n}</div>`;
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=L[b.dataset.i];if(B.kunci||b.className)return;if(cek(x)){b.className='on';d++;$('#hn').textContent=`${d} dari ${n}`;sfx(makan?'nyam':'ambil');dudu(makan?'nyam':'senang');clearTimeout(tm);tm=setTimeout(()=>{if(B&&!B.kunci)dudu('biasa')},1100);bantuan(ya(x));if(d===n)nanti(()=>benar(sk,akhir),1500)}else{b.className='bad';salah(sk,`<b>${nmb(x)}?</b> ${tdk(x)}`,b)}})}
// pilah: masukkan kartu satu per satu ke wadah
function pilah(j,K,W,sk,akhir){kata(j);let i=0;$('#kj').innerHTML=`<div class="sekarang" id="sk"></div>`;$('#ak').innerHTML=`<div class="wadah">${W.map((w,n)=>`<button data-w="${n}" class="w${n}"><b>${w}</b><span></span></button>`).join('')}</div>`;
  const t=()=>{$('#sk').innerHTML=`<div class="krt">${K[i].h}</div><div class="hitn">${i+1} dari ${K.length}</div>`;gerak($('.krt'),[{transform:'translateY(-40px) rotate(-5deg)',opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'ease-out'})};t();let c=0,tunda=false;
  document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(B.kunci||tunda)return;const k=K[i];if(+b.dataset.w!==k.b){c++;return salah(sk,c>1?`${k.s} Pilih <b>${W[k.b]}</b>.`:k.s,b)}
   c=0;if(!B.coba&&i<K.length-1)bin(sk,true);B.coba=0;sfx('taruh');b.querySelector('span').insertAdjacentHTML('beforeend',`<i>${k.i}</i>`);$('#hl').innerHTML='';gerak(b,[{transform:'scale(1.07)'},{transform:'none'}],{duration:260});if(++i<K.length){t();baca(K[i].ya)}else{tunda=true;benar(sk,akhir)}});}
// gosok: bersihkan titik kotor dengan jari
function gosok(){const M=B.J.mandi,ik=B.k==='ikan',T=(ik?[[18,30],[78,26],[30,62],[70,70],[50,40],[20,78]]:B.k==='kura'?[[28,62],[50,40],[72,62],[40,74],[62,80],[62,52]]:[[36,34],[62,40],[40,62],[60,66],[50,82],[50,52],[66,80]]).map(([x,y])=>({x,y,p:1}));
  kata(M.p);$('#dd').hidden=true;$('#kj').innerHTML=`<div class="gosok" id="gs"><div class="pbesar" id="pet">${gmb(B.k,'biasa',{besar:true})}</div>${T.map((t,i)=>`<div class="nd" id="n${i}" style="left:${t.x}%;top:${t.y}%">${brg(M.r)}</div>`).join('')}<div class="alatg" id="al">${brg(M.a)}</div></div>`;
  const a=$('#gs'),al=$('#al');let l=null,sf=0,bs=0;const g=(e,tk)=>{const r=a.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;al.style.left=x+'px';al.style.top=y+'px';const d=tk?40:l?Math.hypot(x-l[0],y-l[1]):0;l=[x,y];if(!d||B.kunci)return;
   T.forEach((t,i)=>{if(t.p<=0||Math.hypot(x-t.x/100*r.width,y-t.y/100*r.height)>r.width*.15)return;t.p-=d/r.width*.62;const e=$('#n'+i);e.style.opacity=Math.max(.12,t.p);if(Date.now()-sf>110){sf=Date.now();sfx('tuang');const b=document.createElement('i');b.className='gbl';b.style.cssText=`left:${x+ri(-30,30)}px;top:${y+ri(-20,20)}px`;a.appendChild(b);setTimeout(()=>b.remove(),700)}
    if(t.p<=0){e.style.visibility='hidden';doremi(bs++);if(bs===T.length){dudu('senang');nanti(()=>benar('',ik?'Kacaku bening lagi!':'Aku bersih dan nyaman. Terima kasih!'),300)}}})};
  a.onpointerdown=e=>{l=null;try{a.setPointerCapture(e.pointerId)}catch(x){}g(e,1)};a.onpointermove=e=>{if(e.pointerType==='mouse'&&!e.buttons){l=null;const r=a.getBoundingClientRect();al.style.left=e.clientX-r.left+'px';al.style.top=e.clientY-r.top+'px';return}g(e)}}
const KUMAN=w=>`<svg viewBox="0 0 100 100" aria-hidden="true">${[0,45,90,135,180,225,270,315].map(a=>R(45,4,10,24,nuansa(w,-.2),5,`transform="rotate(${a} 50 50)"`)).join('')}${O(50,50,32,w)}${mata([39,61],46,6,'bingung')}${mulut(50,60,8,'takut')}</svg>`;
function cuci(){let n=0;kata('Terakhir, cuci tangan dengan sabun. Ketuk semua kumannya!');$('#dd').hidden=true;$('#kj').innerHTML=`<div class="cuci"><div class="sbn">${brg('sabun')}</div>${['#8fce4a','#b58ad0','#4bb3a4','#ff9b54','#8fce4a','#ef7fa4'].map((w,i)=>`<button style="left:${[8,30,54,76,20,64][i]}%;top:${[12,4,8,20,58,60][i]}%;animation-delay:${-i*.5}s" aria-label="Kuman">${KUMAN(w)}</button>`).join('')}</div>`;
  document.querySelectorAll('.cuci button').forEach(b=>b.onclick=()=>{if(b.dataset.x)return;b.dataset.x=1;doremi(n);b.innerHTML='<span class="plop"></span>';if(++n===6)nanti(()=>benar('','Tanganmu bersih. Kuman pergi!'),400)})}
function sehat(){const P=shuffle(SEHAT).slice(0,3);let i=0;const t=()=>{const [a,b]=P[i++];petBesar('biasa');kata('Mana tanda hewan yang <b>sehat</b>?');pilih([a,b],'rawat',`“${b}” adalah tanda hewan sakit. Kalau melihatnya, beri tahu orang dewasa.`,i<P.length?'Betul!':'Betul! Kata dokter, aku sehat!',i<P.length?t:null,'dua')};t()}
// kejar: mainan mengikuti jari, hewan mengikuti mainan
function arena(){const ik=B.k==='ikan',cp={kura:.035,ayam:.07,kambing:.06}[B.k]||.085;let n=0,g=GEN,i=B.i;kata(ik?'Geser jarimu! Aku akan mengikuti. Kumpulkan 8 hati!':'Geser mainannya, aku akan mengejar. Kumpulkan 8 hati!');$('#dd').hidden=true;
  $('#kj').innerHTML=`<div class="arena ${ik?'laut':''}" id="ar"><div class="hti" id="ht">${HATI}</div><div class="krjr" id="kr">${gmb(B.k,'senang',{o:true})}</div><div class="mnn" id="mn">${brg(B.J.main)}</div><div class="hitn" id="hn">0 dari 8</div></div>`;
  const a=$('#ar'),R=()=>a.getBoundingClientRect();let tx=.5,ty=.4,x=.25,y=.7,hx,hy,hd=1;const hb=()=>{do{hx=.1+Math.random()*.8;hy=.16+Math.random()*.68}while(Math.hypot(hx-x,hy-y)<.28);$('#ht').style.left=hx*100+'%';$('#ht').style.top=hy*100+'%';gerak($('#ht'),[{scale:0},{scale:1.2},{scale:1}],{duration:300})};hb();
  const ge=e=>{const r=R();tx=Math.max(.03,Math.min(.97,(e.clientX-r.left)/r.width));ty=Math.max(.05,Math.min(.95,(e.clientY-r.top)/r.height))};a.onpointerdown=a.onpointermove=ge;
  let ak=performance.now();const j=w=>{if(g!==GEN||!B||B.i!==i||B.kunci||!$('#ar'))return;const r=R(),f=Math.min(3,(w-ak)/16.7);ak=w;if($('#modal').hidden){const c=1-(1-cp)**f,dx=(tx-x)*c,dy=(ty-y)*c;x+=dx;y+=dy;if(Math.abs(dx)*r.width>.6)hd=dx>0?-1:1;const lj=ik?0:Math.abs(Math.sin(w/95))*Math.min(14,Math.hypot(dx*r.width,dy*r.height)*3);
    $('#mn').style.left=tx*100+'%';$('#mn').style.top=ty*100+'%';const k=$('#kr');k.style.left=x*100+'%';k.style.top=y*100+'%';k.firstElementChild.style.transform=`translateY(${-lj}px) scaleX(${hd})`;
    if(Math.hypot((x-hx)*r.width,(y-hy)*r.height)<Math.max(56,r.width*.075)){doremi(n++);$('#hn').textContent=`${n} dari 8`;if(n===8)return benar('','Seru sekali! Aku sayang kamu!');hb()}}requestAnimationFrame(j)};requestAnimationFrame(j)}
// petak umpet: petunjuk letak, jawabannya selalu tunggal
const TEMPAT=['kardus','keranjang','pot','bantal','ember','tas'],TEMPATAIR=['batu','karang','kendi','ganggang','kastel','kerang'];
function petunjuk(T,t){const N=T.length,nmT=i=>`<b>${nmk(T[i])}</b>`,C=[];for(let i=0;i<N;i++){if(i===t)continue;if(Math.abs(i-t)===1)C.push([`Aku tepat di sebelah ${i<t?'kanan':'kiri'} ${nmT(i)}.`,p=>p===i+(i<t?1:-1),3]);else C.push([`Aku di sebelah ${i<t?'kanan':'kiri'} ${nmT(i)}, dekat atau jauh.`,p=>i<t?p>i:p<i,1]);C.push([`Aku bukan di ${nmT(i)} dan tidak tepat di sebelahnya.`,p=>Math.abs(p-i)>1,Math.abs(i-t)>1?1:0]);C.push([`Aku bukan di ${nmT(i)}.`,p=>p!==i,1])}
  for(let a=0;a<N;a++)for(let b=a+2;b<N;b++)if(a<t&&t<b)C.push([`Aku ada di antara ${nmT(a)} dan ${nmT(b)}.`,p=>p>a&&p<b,1]);C.push(t>0&&t<N-1?['Aku tidak ada di ujung.',p=>p>0&&p<N-1,1]:['Aku ada di salah satu ujung.',p=>p===0||p===N-1,1]);return C.filter(c=>c[2]&&c[1](t))}
function susunPetunjuk(T,t,mak){const semua=[...T.keys()],C=petunjuk(T,t).filter(c=>c[2]<3);for(let z=0;z<300;z++){let L=[],s=semua;for(const c of shuffle(C)){const q=s.filter(c[1]);if(q.length<s.length){L.push(c);s=q}if(s.length===1||L.length>=mak)break}if(s.length>1)continue;for(const c of [...L]){const M=L.filter(x=>x!==c);if(semua.filter(p=>M.every(m=>m[1](p))).length===1)L=M}if(L.length>1)return L}
  return [petunjuk(T,t).find(c=>c[2]===3)]}
function petak(r){const T=shuffle(B.k==='ikan'?TEMPATAIR:TEMPAT),t=ri(0,5),L=susunPetunjuk(T,t,r+2);kata(r?`Ronde ${r+1}! Di mana aku sekarang?`:'Ayo main petak umpet! Baca petunjukku, lalu ketuk tempat sembunyiku.');$('#dd').hidden=true;
  $('#kj').innerHTML=`<div class="petunjuk">${L.map(c=>`<p>${c[0]}</p>`).join('')}</div><div class="umpet ${B.k==='ikan'?'laut':''}">${T.map((x,i)=>`<button data-i="${i}"><span class="nongol"></span><span class="tpt">${brg(x)}</span>${besar(nmk(x))}</button>`).join('')}<div class="kk"><span>⬅ kiri</span><span>kanan ➡</span></div></div>`;
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(B.kunci||b.classList.contains('kosong'))return;if(i===t){b.querySelector('.nongol').innerHTML=gmb(B.k,'senang',{o:true});b.classList.add('ketemu');suaraHewan(B.k);return benar('logika',pick(['Ketemu! Kamu hebat!','Hihihi, kamu menemukanku!','Wah, kamu pandai membaca petunjuk!']),r<2?()=>petak(r+1):null,1500)}
   b.classList.add('kosong');const c=L.find(c=>!c[1](i));salah('logika',z=>{if(z)document.querySelectorAll('[data-i]').forEach(e=>{if(!L.every(c=>c[1](+e.dataset.i))&&+e.dataset.i%2===i%2)e.classList.add('kosong')});return `Bukan di situ. Ingat petunjuk ini: “${c[0]}”${z?' Tempat yang pudar pasti kosong.':''}`},b)})}
function usai(){const {k,h,miss}=B,p=P_(k),bt=miss<=2?3:miss<=6?2:1,lama=p.bt[h]||0,u0=umur(k),s0=slot(),d=B.dapat,L=B.L.slice(0,-1).map(x=>x[0]).filter(x=>x!=='air');p.bt[h]=Math.max(lama,bt);p.bk=p.bk||[];p.bk[h]={d:hari(),l:L};const u1=umur(k),bonus=lama?5:15;dapat(bonus);stat().rawat++;catat('rawat');save();
  const baru=slot()>s0?URUT[slot()-1]:null,tamat=!lama&&hariKe(k)===NHARI;mood('pesta');sfx('menang');confetti();
  modal(`<div class="pic besar" id="pj">${gmb(k,'senang')}</div><h2>${tamat?`${nm(k)} menjadi sahabat sejatimu!`:`Hari ke-${h+1} selesai!`}</h2><div class="bb">${bint(bt)}</div><p>${tamat?`Kamu merawat ${nm(k)} dari kecil sampai dewasa. Terima kasih sudah bertanggung jawab!`:u1>u0?`Lihat! ${nm(k)} tumbuh lebih besar.`:`${nm(k)} merasa disayang.`}</p>${baru&&!S.hw[baru]?`<p class="info"><span>${satwa(baru,{u:0,m:'senang',o:true})}</span>${JENIS[baru].j} sekarang bisa kamu adopsi!</p>`:''}<p class="hdh">${HATI} +${d+bonus}</p><div class="row mid">${tombol('bh','📖 Buku harian','w')}${tombol('x','Pulang ke rumah','g')}</div>`);
  lompat($('#pj'));suaraHewan(k);on('#x',()=>pindah(beranda));on('#bh',()=>pindah(()=>buku('harian',k)))}
