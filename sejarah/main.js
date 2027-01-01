const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-sejarah-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const acak=a=>{if(a.length<2)return[...a];let b;do b=kocok(a);while(b.every((x,i)=>x===a[i]));return b};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// ks: bintang per kisah (1..3) · cahaya: poin · len: lentera milik · pakai: lentera yang dipasang
let S={cahaya:0,ks:{},len:[0],pakai:0,kata:{},hist:{},har:null,jwb:{},suara:false,baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},ikutPutar=false;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f,putar=false){GEN++;tutup();diam();MUS.pelan=false;layar=f;ikutPutar=putar;f();app.scrollTop=0}
let tT;function toast(m,ms=2600){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function percik(){for(let i=0;i<24;i++){const s=document.createElement('i');s.className='percik';s.style.cssText=`left:${Math.random()*100}vw;animation-delay:${Math.random()*.7}s;--b:${['#ffb938','#1fb5a8','#e4675a','#fff3c4'][i%4]};--u:${10+Math.random()*14}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),3600)}}
function modal(h){$('#modal').innerHTML=`<div class="win" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const bint=n=>`<span class="stars" aria-label="${n} dari 3 bintang"><b>${'★'.repeat(n)}</b>${'★'.repeat(3-n)}</span>`;
// {kata|arti}
const KATA={},SEMUA=BABAK.flatMap((b,i)=>b.k.map((k,j)=>({...k,b:i,j})));
SEMUA.forEach(k=>k.p.forEach(p=>p[1].replace(/\{([^|}]+)\|([^}]+)\}/g,(_,a,b)=>{KATA[a]=b})));
const olah=s=>s.replace(/\{([^|}]+)\|([^}]+)\}/g,(_,k)=>`<button class="kt" data-k="${k}">${k}</button>`),polos=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1');
document.addEventListener('click',e=>{const k=e.target.closest('.kt');if(!k)return;const n=k.dataset.k;sfx('halaman');toast(`${n}: ${KATA[n]}`,5000);if(!S.kata[n])S.kata[n]=1;catat('kata');save()});

// ---------- kemajuan ----------
const sudah=id=>S.ks[id]||0,nBab=i=>BABAK[i].k.filter(k=>sudah(k.id)).length,nTot=()=>SEMUA.filter(k=>sudah(k.id)).length;
const gelar=()=>GELAR.filter(g=>nTot()>=g[0]).pop()[1],lanjut=()=>SEMUA.find(k=>!sudah(k.id));
const stat=()=>S.hist[hari()]=S.hist[hari()]||{k:0,ok:0,no:0};
function nilai(ok){stat()[ok?'ok':'no']++;if(ok)catat('benar');save()}
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){let n=7;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;S.har={d,ids:[nTot()<SEMUA.length?'kisah':'kuis',['benar','dengar'][n%2],['siapa','kuis','kata'][(n>>>3)%3]].filter((x,i,a)=>a.indexOf(x)===i),p:{},ok:{}};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const l=h.p[id]||0;h.p[id]=Math.min(m.n,l+n);if(l<m.n&&h.p[id]>=m.n)setTimeout(()=>toast('Misi selesai: '+m.t),id==='kata'?5100:400)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length};
function cahaya(n){S.cahaya+=n;const k=$('#kn');if(k)k.textContent=S.cahaya}

// ---------- kepala ----------
const ICM={nyala:'🎵',rebana:'🪘',mati:'🔇'};
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':`<span class="lgo">${lentera(S.pakai)}</span>`}<h1>${judul}</h1><span class="pill" aria-label="Cahaya">✨ <span id="kn">${S.cahaya}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${ICM[MUS.mode]}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=()=>{sfx('tap');setMusik()}}
function setMusik(){if(!$('#modal').hidden)return;const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid">${[['nyala','🎵 Musik'],['rebana','🪘 Rebana saja'],['mati','🔇 Mati']].map(([k,n])=>`<button data-m="${k}" class="${MUS.mode===k?'on':''}">${n}</button>`).join('')}</div><label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label><div class="tabs mid">${[['auto','🔀 Ikut kisah'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><p class="soft">Saat cerita dibaca, musik mengecil sendiri.</p><button class="btn" id="tt">Selesai</button>`);
  on('[data-m]',b=>{MUS.mode=b.dataset.m;musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=ICM[MUS.mode]})};isi()}
const keluar=f=>()=>{modal('<h2>Berhenti dulu?</h2><p>Kisah ini akan dimulai lagi dari halaman pertama.</p><div class="row mid"><button class="btn w" id="ya">Ya, keluar</button><button class="btn" id="tdk">Lanjutkan</button></div>');on('#ya',f);on('#tdk',tutup)};

// ---------- beranda ----------
function beranda(){mood('fajar');kepala('Jejak Cahaya');const a=siapAmbil(),l=lanjut(),n=nTot();
  app.innerHTML=`<div class="rumah">${adegan('malam gurun|bulan 690 90 .9; karavan 640 440 .7','bg')}<div class="isi0"><div class="sapa"><span class="lb">${lentera(S.pakai)}</span><div><h2>${n===0?'Nyalakan lentera pertamamu':n===SEMUA.length?'Semua lentera sudah menyala!':`${n} dari ${SEMUA.length} lentera menyala`}</h2><p>${gelar()}</p>${l?`<button class="btn" id="lj">${n?'Lanjut':'Mulai'}: ${l.t}</button>`:''}</div></div>
  <div class="gerbang">${BABAK.map((b,i)=>`<button class="gb" data-i="${i}" style="--w:${b.w}"><span class="lk">${adegan(b.g)}</span><b>${b.n}</b><span class="bar"><i style="width:${100*nBab(i)/b.k.length}%"></i></span><small>${nBab(i)} dari ${b.k.length} kisah</small></button>`).join('')}</div></div></div>
  <nav class="dock"><button id="ms" class="${a?'hot':''}"><i>🎯</i>Misi harian${a?`<span class="dot">${a}</span>`:''}</button><button id="gw"><i>📜</i>Garis waktu</button><button id="sa"><i>🕵️</i>Siapa Aku?</button><button id="kc"><i>💡</i>Kuis Cahaya</button><button id="kl"><i>🏮</i>Koleksi${S.cahaya>=25&&S.len.length<12?'<span class="dot">!</span>':''}</button><button id="or"><i>👨‍👩‍👧</i>Orang tua</button></nav>`;
  on('.gb',b=>pindah(()=>jalur(+b.dataset.i),true));if(l)on('#lj',()=>mulai(l.b,l.j));on('#ms',()=>pindah(halMisi));on('#gw',()=>pindah(garisWaktu));on('#sa',()=>pindah(siapaAku));on('#kc',()=>pindah(kuisCahaya));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#or',()=>pindah(ortu))}

// ---------- jalur lentera: dari malam menuju fajar ----------
function jalur(i){const b=BABAK[i],N=b.k.length;mood(b.lagu);kepala(b.n,()=>pindah(beranda,true));
  app.innerHTML='<div class="jalur" id="jl"></div>';const jl=$('#jl'),H=jl.clientHeight,W0=jl.clientWidth,L=Math.max(190,Math.min(230,W0*.24)),W=Math.max(W0,L*(N+.5)),nx=b.k.findIndex(k=>!sudah(k.id)),ada=nx<0?N-1:nx;
  const X=j=>L*(j+.72)+(W-L*(N+.5))/2,Y=j=>H*(j%2?.33:.62),pt=b.k.map((_,j)=>[X(j),Y(j)]);
  const bukit=(y,a,p,c)=>{let d=`M0 ${H*y}`;for(let x=0;x<=W;x+=20)d+=`L${x} ${H*(y+a*Math.sin(x/p))}`;return `<path d="${d}L${W} ${H}L0 ${H}Z" fill="${c}"/>`};
  const jln=pt.map((p,j)=>j?`C${(p[0]+pt[j-1][0])/2} ${pt[j-1][1]} ${(p[0]+pt[j-1][0])/2} ${p[1]} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('');
  jl.innerHTML=`<div class="pjg" style="width:${W}px"><svg width="${W}" height="${H}" style="width:${W}px;height:${H}px" aria-hidden="true"><defs><linearGradient id="fj"><stop offset="0" stop-color="#0e1a3a"/><stop offset=".45" stop-color="#33508c"/><stop offset=".78" stop-color="#b8688a"/><stop offset="1" stop-color="#ffb868"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#fj)"/>${ulang(90,q=>C((q*197)%Math.round(W*.72),(q*89)%Math.round(H*.45),1.2+q%3*.7,'#fff8dc',`opacity="${.4+q%5*.12}"`))}${T(W-90,H*.3,1,B.matahari())}${T(90,H*.16,.8,B.bulan())}${bukit(.5,.05,170,'#8a5a4a')}${bukit(.66,.04,230,'#c48a58')}${bukit(.86,.025,150,'#dfab6b')}<path d="${jln}" fill="none" stroke="#fbe6b8" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17" opacity=".9"/>${ulang(Math.ceil(N/2),q=>T(X(q*2)+L*.5,H*.95,.62,q%2?B.palem():B.tenda()))}</svg>
   ${b.k.map((k,j)=>{const s=sudah(k.id);return `<button class="pos ${s?'nyala':''} ${j===ada&&!s?'ini':''}" data-j="${j}" style="left:${pt[j][0]}px;top:${pt[j][1]}px"><span class="lt">${lentera(s?S.pakai:0)}</span><span class="lbn"><b>${k.t}</b><small>${k.th}</small>${s?bint(s):''}</span></button>`}).join('')}
   <span class="ut" style="left:${pt[ada][0]-L*.36}px;top:${pt[ada][1]+4}px"><svg viewBox="-90 -130 200 135" aria-hidden="true">${B.unta(1)}</svg></span></div>`;
  jl.scrollLeft=pt[ada][0]-W0/2;on('.pos',x=>mulai(i,+x.dataset.j))}

// ---------- satu kisah: baca, bermain, kuis, lentera menyala ----------
let A=null;
function mulai(i,j){A={i,j,k:BABAK[i].k[j],h:0,ok:0};pindah(baca_)}
const balik=()=>pindah(()=>jalur(A.i),true);
const langkah=n=>`<ol class="lkh" aria-label="Langkah">${['Baca','Bermain','Kuis'].map((t,i)=>`<li class="${i<n?'ok':i===n?'now':''}">${t}</li>`).join('')}</ol>`;
function baca_(){const k=A.k,N=k.p.length,[g,t,c]=k.p[A.h];mood(BABAK[A.i].lagu);MUS.pelan=true;kepala(k.t,A.h?keluar(balik):balik);
  app.innerHTML=`<div class="baca"><figure>${adegan(g,'utuh')}${c?`<figcaption>${c}</figcaption>`:''}</figure><div class="tks">${langkah(0)}<p class="cr">${olah(t)}</p><div class="nav"><button class="btn w" id="sb" ${A.h?'':'disabled'} aria-label="Halaman sebelumnya">◀</button><button class="btn w ${S.suara?'aktif':''}" id="sr" aria-pressed="${S.suara}">${S.suara?'🔊 Suara nyala':'🔈 Bacakan'}</button><span class="hl">${A.h+1}/${N}</span><button class="btn" id="lt">${A.h<N-1?'Lanjut ▶':'Bermain ▶'}</button></div></div></div>`;
  const ucap=()=>{baca((A.h?'':k.t+'. ')+polos(t));catat('dengar');save()};
  $('#sr').onclick=()=>{S.suara=!S.suara;save();const b=$('#sr');b.classList.toggle('aktif',S.suara);b.setAttribute('aria-pressed',S.suara);b.textContent=S.suara?'🔊 Suara nyala':'🔈 Bacakan';S.suara?ucap():diam()};
  $('#sb').onclick=()=>{sfx('halaman');A.h--;pindah(baca_)};$('#lt').onclick=()=>{sfx('halaman');if(A.h<N-1){A.h++;pindah(baca_)}else pindah(bermain)};if(S.suara)ucap()}
function bermain(){const m=A.k.m;mood('main');kepala(A.k.t,keluar(balik));app.innerHTML=`<div class="main1">${langkah(1)}<h2 class="jdm">${m.t}</h2><div class="arena" id="ar"></div><p class="kab" id="kb" role="status"></p>${m.k&&typeof m.k==='string'?`<p class="cat">${m.k}</p>`:''}<div id="sl"></div></div>`;
  MAIN[m.j]($('#ar'),m,t=>{$('#kb').textContent=t},(pesan)=>{sfx('nyala');$('#kb').textContent=pesan||'Hebat, berhasil!';$('#kb').classList.add('sip');$('#sl').innerHTML='<button class="btn" id="kz">Lanjut ke kuis ▶</button>';on('#kz',()=>pindah(kuis));$('#sl').scrollIntoView({block:'nearest',behavior:'smooth'})})}
// soal pilihan ganda berurutan; dipakai kuis kisah, Kuis Cahaya, dan Siapa Aku
function soalan(Q,atas,selesai){let i=0,ok=0;const jln=()=>{const q=Q[i];let coba=0,beres=false;app.innerHTML=`<div class="qz">${atas}<div class="ttk">${Q.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div><div class="qk">${q.g?`<div class="qg">${q.g}</div>`:''}<div class="qi">${q.h||''}<h2>${q.t}</h2><div class="opt">${kocok([0,1,2,3].slice(0,q.o.length)).map(k=>`<button data-k="${k}">${q.o[k]}</button>`).join('')}</div><p class="bantu" id="bt" role="status" hidden></p></div></div></div>`;if(q.siap)q.siap();
   document.querySelectorAll('.opt button').forEach(b=>b.onclick=()=>{if(beres||b.disabled)return;const t=$('#bt');if(b.dataset.k==='0'){beres=true;b.classList.add('ok');sfx('ok');if(!coba)ok++;nilai(!coba);if(q.benar)q.benar(coba);nanti(()=>{i++;i<Q.length?jln():selesai(ok)},q.jeda||1000)}else{coba++;b.disabled=true;b.classList.add('bad');sfx('no');if(q.salah)q.salah(coba);else{t.hidden=false;t.textContent=coba>1?`Jawabannya: ${q.o[0]}.`:'Belum tepat. Ingat lagi ceritanya, lalu coba yang lain.'}}})};jln()}
const jadiSoal=(k,q)=>({t:q[0],o:q.slice(1),g:stiker(k.s[1],k.j)});
function kuis(){mood(BABAK[A.i].lagu);kepala('Kuis: '+A.k.t,keluar(balik));soalan(A.k.q.map(q=>jadiSoal(A.k,q)),langkah(2),selesaiKisah)}
function selesaiKisah(ok){const k=A.k,b=Math.max(1,ok),lama=sudah(k.id),g0=gelar(),u=(lama?2:10)+b*2;S.ks[k.id]=Math.max(lama,b);cahaya(u);if(!lama)stat().k++;catat('kisah');save();sfx('menang');percik();const g1=gelar(),nb=nBab(A.i)===BABAK[A.i].k.length&&!lama,nx=BABAK[A.i].k[A.j+1]?[A.i,A.j+1]:BABAK[A.i+1]?[A.i+1,0]:null;
  modal(`<div class="hadiah"><span class="l1">${lentera(S.pakai)}</span><span class="s1">${stiker(k.s[1],A.j)}</span></div><h2>${lama?'Kisah selesai lagi!':'Lentera menyala!'}</h2>${bint(b)}<p>${lama?'':`Stiker baru: <b>${k.s[0]}</b><br>`}${ok} dari 3 benar pada jawaban pertama. ✨ +${u}</p>${nb?`<p class="naik">Semua kisah di ${BABAK[A.i].s} sudah kamu baca!</p>`:''}${g0!==g1?`<p class="naik">Gelar barumu: <b>${g1}</b></p>`:''}<div class="row mid"><button class="btn w" id="kj">Lihat jalur</button>${nx?`<button class="btn" id="nx">Kisah berikutnya ▶</button>`:'<button class="btn" id="hm">Ke beranda</button>'}</div>`);
  on('#kj',balik);if(nx)on('#nx',()=>mulai(...nx));else on('#hm',()=>pindah(beranda,true))}

// ---------- Siapa Aku ----------
function siapaAku(){mood('penemu');kepala('Siapa Aku?',()=>pindah(beranda,true));let poin=0;const T8=kocok(AKU).slice(0,6);
  soalan(T8.map(a=>{const lain=kocok(AKU.filter(x=>x[0]!==a[0]&&x[1]===a[1])).slice(0,3),dp=a[1]==='nabi'?kocok(AKU.filter(x=>x[0]!==a[0]&&x[1]!=='tokoh')).slice(0,3):lain;let n=1;const isi=()=>{const u=$('#pt');if(!u)return;u.innerHTML=a[2].slice(0,n).map(p=>`<li>${p}</li>`).join('');const b=$('#ptl');b.hidden=n>=3;b.textContent=`Minta petunjuk lagi (${3-n})`};
    return {t:'Siapa aku?',h:'<ul class="ptj" id="pt"></ul><button class="btn w s" id="ptl"></button>',o:[a[0],...dp.map(x=>x[0])],siap:()=>{isi();on('#ptl',()=>{n++;isi()})},salah:()=>{if(n<3){n++;isi();toast('Belum tepat. Ini petunjuk baru.')}else toast('Belum tepat, coba yang lain.')},benar:c=>{poin+=Math.max(1,4-n-(c>1?1:0));toast(`Betul, ${a[0]}!`,1500)},jeda:1500}}),'',ok=>{cahaya(poin);catat('siapa');save();sfx('menang');percik();modal(`<div class="bsr">🕵️</div><h2>${ok>=5?'Kamu kenal semuanya!':'Terima kasih sudah menebak!'}</h2><p>${ok} dari 6 tertebak langsung. ✨ +${poin}</p><div class="row mid"><button class="btn w" id="x">Ke beranda</button><button class="btn" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(beranda,true));on('#lg',()=>pindah(siapaAku))})}
function kuisCahaya(){mood('kota');kepala('Kuis Cahaya',()=>pindah(beranda,true));const bc=SEMUA.filter(k=>sudah(k.id)),src=bc.length>=4?bc:SEMUA.slice(0,Math.max(4,bc.length));const Q=kocok(src.flatMap(k=>k.q.map(q=>jadiSoal(k,q)))).slice(0,10);
  soalan(Q,`<p class="soft mid2">${bc.length>=4?'Soal dari kisah yang sudah kamu baca':'Baca lebih banyak kisah supaya soalnya makin beragam'}</p>`,ok=>{const u=ok+2;cahaya(u);catat('kuis');save();sfx('menang');percik();modal(`<div class="bsr">💡</div><h2>${ok>=9?'Ingatanmu terang sekali!':ok>=6?'Bagus, terus belajar!':'Yuk, baca lagi kisahnya!'}</h2><p>${ok} dari ${Q.length} benar pada jawaban pertama. ✨ +${u}</p><div class="row mid"><button class="btn w" id="x">Ke beranda</button><button class="btn" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(beranda,true));on('#lg',()=>pindah(kuisCahaya))})}

// ---------- garis waktu, misi, koleksi, orang tua ----------
function garisWaktu(){mood('fajar');kepala('Garis Waktu',()=>pindah(beranda,true));
  app.innerHTML=`<div class="page"><p class="soft">Ketuk kisah untuk membacanya. Lentera yang menyala berarti kisahnya sudah kamu baca.</p>${BABAK.map((b,i)=>`<h3 class="gwb" style="--w:${b.w}">${b.n}</h3><div class="gw">${b.k.map((k,j)=>`<button data-i="${i}" data-j="${j}" class="${sudah(k.id)?'on':''}" style="--w:${b.w}"><span class="th">${k.th}</span><span class="ti"></span><span class="tj">${k.t}</span></button>`).join('')}</div>`).join('')}</div>`;on('.gw button',b=>mulai(+b.dataset.i,+b.dataset.j))}
function halMisi(){mood('fajar');kepala('Misi Harian',()=>pindah(beranda,true));const h=misi();
  app.innerHTML=`<div class="page"><h2>Misi hari ini</h2><p class="soft">Besok ada misi baru.</p><div class="misi">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0,s=p>=m.n;return `<div><span class="ic">${m.e}</span><span class="tx">${m.t}<span class="bar"><i style="width:${100*p/m.n}%"></i></span><small>${p} dari ${m.n}</small></span>${h.ok[id]?'<b class="sip">✓ Diambil</b>':`<button class="btn s" data-a="${id}" ${s?'':'disabled'}>✨ +${m.u}</button>`}</div>`}).join('')}</div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=1;cahaya(5);save();sfx('nyala');halMisi()})}
function koleksi(tab){mood('fajar');kepala('Koleksi',()=>pindah(beranda,true));const nk=Object.keys(KATA).sort((a,b)=>a.localeCompare(b,'id')),pk=nk.filter(k=>S.kata[k]);
  const isi={stiker:()=>`<p class="soft">${nTot()} dari ${SEMUA.length} stiker. Tepi emas berarti kuisnya sempurna.</p>${BABAK.map(b=>`<h3>${b.n}</h3><div class="alb">${b.k.map((k,j)=>{const s=sudah(k.id);return `<div class="${s?s===3?'emas':'':'no'}">${stiker(k.s[1],j)}<span>${s?k.s[0]:'Belum ada'}</span></div>`}).join('')}</div>`).join('')}`,
   lentera:()=>`<p class="soft">Pilih lentera yang kamu bawa. Lentera baru ditukar dengan ✨ 25.</p><div class="alb">${ulang(12,i=>{const m=S.len.includes(i);return `<button data-n="${i}" class="${m?S.pakai===i?'emas':'':'no'}">${lentera(i)}<span>${m?S.pakai===i?'Dipakai':'Pakai':'✨ 25'}</span></button>`})}</div>`,
   kata:()=>`<p class="soft">${pk.length} dari ${nk.length} kata sudah kamu ketuk di dalam cerita.</p><dl class="kms">${pk.map(k=>`<div><dt>${k}</dt><dd>${KATA[k]}</dd></div>`).join('')||'<p>Belum ada kata. Ketuk kata bergaris titik saat membaca cerita.</p>'}</dl>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker','⭐ Stiker'],['lentera','🏮 Lentera'],['kata','🔎 Kamus kata']].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-t]',b=>pindah(()=>koleksi(b.dataset.t)));on('[data-n]',b=>{const i=+b.dataset.n;if(!S.len.includes(i)){if(S.cahaya<25)return toast(`Kumpulkan ✨ ${25-S.cahaya} lagi, ya!`);cahaya(-25);S.len.push(i);sfx('nyala');percik()}S.pakai=i;save();const y=$('.page').scrollTop;koleksi('lentera');$('.page').scrollTop=y})}
function ortu(){kepala('Halaman Orang Tua',()=>pindah(beranda,true));const H=Object.entries(S.hist).sort().reverse().slice(0,10),tj=Object.values(S.hist).reduce((a,h)=>[a[0]+h.ok,a[1]+h.no],[0,0]),j=tj[0]+tj[1];
  app.innerHTML=`<div class="page ot"><div class="stat"><div><b>${nTot()}</b>dari ${SEMUA.length} kisah selesai</div><div><b>${j?Math.round(100*tj[0]/j)+'%':'–'}</b>benar pada jawaban pertama</div><div><b>${Object.keys(S.kata).length}</b>kata sulit dibuka</div><div><b>${Object.keys(S.hist).length}</b>hari belajar</div></div>
  <h3>Isi tiap babak</h3><ul>${BABAK.map((b,i)=>`<li><b>${b.n}</b>: ${nBab(i)} dari ${b.k.length} kisah</li>`).join('')}</ul>
  ${H.length?`<h3>Hari terakhir belajar</h3><table><tr><th>Tanggal</th><th>Kisah baru</th><th>Benar langsung</th><th>Perlu diulang</th></tr>${H.map(([d,h])=>`<tr><td>${d.split('-').reverse().join('/')}</td><td>${h.k}</td><td>${h.ok}</td><td>${h.no}</td></tr>`).join('')}</table>`:''}
  <h3>Cara kisah ini ditulis</h3><ul>${CATATAN.map(c=>`<li>${c}</li>`).join('')}</ul><h3>Sumber utama</h3><ul>${SUMBER.map(([a,b])=>`<li><b>${a}</b>: ${b}</li>`).join('')}</ul><p class="soft">Kalau ada bagian yang berbeda dengan pelajaran di sekolah atau pengajian anak, ikuti guru anak Anda.</p>
  <h3>Pengaturan</h3><p class="soft">Musik bisa diubah menjadi rebana saja atau dimatikan lewat tombol di kanan atas.</p><button class="btn w" id="ul">Mulai dari awal</button></div>`;
  on('#ul',()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Bintang, stiker, dan lentera akan hilang dan tidak bisa dikembalikan.</p><div class="row mid"><button class="btn w" id="ya">Hapus</button><button class="btn" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{localStorage.removeItem(LS);location.reload()})})}

let rT;addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{if(ikutPutar&&$('#modal').hidden)layar()},200)});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
pindah(beranda,true);
if(S.baru){modal(`<div class="hadiah"><span class="l1">${lentera(0)}</span></div><h2>Assalamu’alaikum!</h2><p>Ayo menyusuri jejak cahaya: kisah Nabi Muhammad saw., para khalifah, dan para penemu muslim. Setiap kisah yang selesai menyalakan satu lentera.</p><p class="soft">Setiap mendengar nama Nabi, ucapkan selawat, ya.</p><button class="btn" id="mm">Ayo berangkat</button>`);on('#mm',()=>{S.baru=false;save();tutup()})}
