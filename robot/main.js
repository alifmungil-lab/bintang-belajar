const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-robot-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
const acakan=n=>{let s=n%2147483646+1;for(let i=0;i<5;i++)s=s*16807%2147483647;return()=>{s=s*16807%2147483647;return s/2147483647}};
let S={baut:0,lv:{},st:[],hist:{},har:null,cap:0,warna:0,hias:0,jejak:0,buka:false,baru:true,akhir:0,ajar:{},cepat:1,kutu:0,tebak:0,buat:[],hariIni:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},G=null;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;G=null;tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2800)}
function confetti(){const e=['⭐','🎉','🔩','🌟','🎊'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const aman=s=>String(s).replace(/[<>&"]/g,'');
const cw=()=>WARNA[S.warna][1],robotku=(o={})=>robot({c:cw(),t:HIASAN[S.hias][0],...o});
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);

// ---------- kemajuan ----------
const LV=(i,j)=>PLANET[i].lv[j],sel=(i,j)=>S.lv[i+'-'+j]||0,NL=6;
const banyak=i=>PLANET[i].lv.filter((_,j)=>sel(i,j)).length;
const planetBuka=i=>S.buka||i===0||sel(i-1,3)>0;
const lvBuka=(i,j)=>planetBuka(i)&&(S.buka||j===0||sel(i,j-1)>0);
const tamat=i=>banyak(i)===NL;
const berikut=i=>{for(let j=0;j<NL;j++)if(!sel(i,j))return j;return -1};
const totBintang=()=>Object.values(S.lv).reduce((a,b)=>a+b,0);
const totLv=()=>Object.keys(S.lv).length;
const stat=()=>S.hist[hari()]=S.hist[hari()]||{menang:0,coba:0,kristal:0};

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){const n=bibit(d);S.har={d,ids:[['level','kristal'][n%2],'harian',['kutu','tebak','buat','tiga'][(n>>>3)%4]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Baut">🔩 <span id="kn">${S.baut}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function baut(n){S.baut+=n;const k=$('#kn');if(k)k.textContent=S.baut}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- peta bintang ----------
const tegak=()=>innerHeight>innerWidth||innerWidth<700;
const POS={l:[[13,66],[31,29],[49,68],[67,28],[86,64],[88,20]],p:[[25,84],[72,71],[27,54],[73,41],[27,26],[73,13]]};
const garis=a=>a.map((p,i)=>{if(!i)return `M${p}`;const q=a[i-1],m=(p[0]+q[0])/2;return `C${m} ${q[1]} ${m} ${p[1]} ${p}`}).join('');
const jalan=(a,c)=>`<path d="${garis(a)}" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="1 17" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
const bintangLangit=[...Array(70)].map((_,i)=>`<circle cx="${acak2(i,1)*1000}" cy="${acak2(i,2)*700}" r="${1.4+acak2(i,3)*2.8}" fill="${i%6?'#fff':'#ffd23f'}" opacity="${.35+acak2(i,4)*.6}"/>`).join('');
function peta(){mood('peta');kepala('Robot Penjelajah');const P=POS[tegak()?'p':'l'],amb=siapAmbil(),akhir=planetBuka(S.akhir)?S.akhir:0,hk=S.hariIni===hari();
  app.innerHTML=`<div class="map"><svg class="langit" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bintangLangit}</svg><svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jalan(P,'#ffd98a')}</svg>
   ${PLANET.map((p,i)=>{const b=planetBuka(i);return `<button class="plt" data-i="${i}" style="--x:${P[i][0]}%;--y:${P[i][1]}%">${planet(i,!b)}${i===akhir?`<span class="here">${robotku({ang:true})}</span>`:''}<span class="nm">${b?'':'🔒 '}${p.n}<small>${b?`${banyak(i)} dari ${NL} labirin`:'Belum terbuka'}</small></span></button>`}).join('')}</div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="lh"><i>☄️</i>Labirin Hari Ini${hk?'<span class="dot ok">✓</span>':''}</button><button id="kt"><i>🐞</i>Cari Kutu</button><button id="tb"><i>🔮</i>Tebak Langkah</button><button id="bu"><i>🏗️</i>Buat Labirin</button><button id="kl"><i>📔</i>Koleksi${S.baut>=20&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="ak"><i>🔧</i>Robotku</button></nav>`;
  on('.plt',b=>{const i=+b.dataset.i;if(!planetBuka(i))return toast(`Selesaikan labirin ke-4 di ${PLANET[i-1].n} dulu, ya!`);S.akhir=i;save();pindah(()=>halPlanet(i))});
  on('#ms',()=>pindah(halMisi));on('#lh',()=>pindah(harian));on('#kt',()=>pindah(cariKutu));on('#tb',()=>pindah(tebak));on('#bu',()=>pindah(halBuat));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#ak',()=>pindah(aku))}
const NP={l:[[11,74],[27,50],[43,76],[59,52],[75,76],[90,50]],p:[[24,88],[72,77],[27,64],[72,52],[27,40],[72,28]]};
function halPlanet(i){mood(MOOD[i]);const p=PLANET[i],P=NP[tegak()?'p':'l'],nx=berikut(i);kepala(p.n,()=>pindah(peta));
  app.innerHTML=`<div class="isle">${pemandangan(i)}<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jalan(P,'#fff')}</svg><div class="sign"><h3>${p.t}</h3><button class="btn w s" id="aj">📖 Pelajari</button></div>
  ${p.lv.map((l,j)=>{const b=lvBuka(i,j),s=sel(i,j);return `<button class="node ${b?s?'sdh':'':'lock'} ${b&&j===nx?'next':''}" data-j="${j}" style="--x:${P[j][0]}%;--y:${P[j][1]}%">${b&&j===nx?`<span class="bot">${robotku({ang:true})}</span>`:''}<span class="bul">${b?j+1:'🔒'}</span><span class="nm">${l.n}<small>${s?bint(s):b?'Ayo dicoba':'Terkunci'}</small></span></button>`}).join('')}</div>`;
  on('#aj',()=>ajar(i,tutup));on('.node',b=>{const j=+b.dataset.j;if(!lvBuka(i,j))return toast(`Selesaikan ${LV(i,j-1).n} dulu, ya!`);pindah(()=>level(i,j))})}
const MOOD=['taman','mesin','pasir','salju','taman','mesin'];
function ajar(i,f){const p=PLANET[i];S.ajar[i]=1;save();modal(`<div class="pic kecil">${robotku({ang:true,u:'tawa'})}</div><h2>${p.t}</h2><p>${p.ajar}</p><div class="cth">${contohProg(urai(p.cth))}</div><div class="row mid"><button class="btn w" id="bc">🔊 Bacakan</button><button class="btn g" id="x">Aku siap!</button></div>`);on('#bc',()=>baca(p.t+'. '+p.ajar));on('#x',()=>{if('speechSynthesis' in window)speechSynthesis.cancel();f()})}
const contohProg=pr=>`<div class="jalur mati">${htmlL(pr.utama)}</div>${pr.jurus.length?`<div class="jalur mati jr"><b class="lb">Jurus</b>${htmlL(pr.jurus)}</div>`:''}`;
function level(i,j){const l=LV(i,j);const palet=[...new Set('MLR'+l.s.replace(/[\d\[\]|]/g,c=>/\d/.test(c)?'N':'').replace('*','U'))];
  main({judul:`${j+1}. ${l.n}`,m:l.m,sol:l.s,palet:urut(palet),par:hitung(urai(l.s)),tema:i,h:l.h,mood:MOOD[i],kembali:()=>pindah(()=>halPlanet(i)),ulang:()=>pindah(()=>level(i,j)),
    selesai(b){const k=i+'-'+j,lama=sel(i,j),bukaDulu=i<5&&planetBuka(i+1),tamatDulu=tamat(i);S.lv[k]=Math.max(lama,b);const dapat=(lama?2:6)+Math.max(0,b-lama)*4;
      const teks=[];if(i<5&&!bukaDulu&&planetBuka(i+1))teks.push(`🪐 ${PLANET[i+1].n} sekarang terbuka!`);if(!tamatDulu&&tamat(i)){const h=HIASAN.find(x=>x[2]===i);teks.push(`🎁 ${p_(i)} tamat! Hiasan robot baru: ${h[1]}.`)}
      for(const [e,n,s] of JEJAK)if(s&&totBintang()>=s&&totBintang()-Math.max(0,b-lama)<s)teks.push(`${e} Jejak baru terbuka: ${n}.`);
      return {dapat,teks,lanjut:j<NL-1?['Labirin berikutnya',()=>pindah(()=>level(i,j+1))]:['Lihat peta',()=>pindah(peta)]}}});
  if(j===0&&!S.ajar[i])ajar(i,tutup)}
const p_=i=>PLANET[i].n;
const urut=a=>[...'MLRJNFUbpw'].filter(c=>a.includes(c));

// ---------- papan ----------
let UKUR=null;
function pasangPapan(P,tm,o={}){const B=$('#bd');B.innerHTML=papan(P,tm)+`<div class="jj" id="jj"></div>${P.k.map((k,i)=>`<div class="el kr" data-kr="${i}" style="--cx:${k.x};--cy:${k.y}">${KRISTAL}</div>`).join('')}${P.f?`<div class="el bdr" style="--cx:${P.f.x};--cy:${P.f.y}">${BENDERA}</div>`:''}${P.s?`<div class="el rb" id="rb"><div class="put" id="pt"><div id="lp">${robotAtas(cw())}</div></div></div>`:''}`;
  UKUR=()=>{const w=$('#wb');if(!w)return;const s=Math.floor(Math.min((w.clientWidth-20)/P.w,(w.clientHeight-20)/P.h,o.maks||118));B.style.setProperty('--s',s+'px');B.style.width=s*P.w+'px';B.style.height=s*P.h+'px'};UKUR()}
addEventListener('resize',()=>UKUR&&UKUR());
function taruh(x,y,ang,ms){const r=$('#rb');if(!r)return;r.style.transitionDuration=$('#pt').style.transitionDuration=ms+'ms';r.style.setProperty('--cx',x);r.style.setProperty('--cy',y);$('#pt').style.transform=`rotate(${ang}deg)`}
function bekas(x,y){const e=JEJAK[S.jejak][0],d=document.createElement('div');d.className='el bks';d.style.setProperty('--cx',x);d.style.setProperty('--cy',y);d.innerHTML=e?`<span>${e}</span>`:'<i></i>';$('#jj')?.appendChild(d)}
const gerak=(el,k,o)=>{if(el&&el.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate(k,o)};
function animasi(e,A,ms){ // satu kejadian dari mesin
  if(e.k==='maju'||e.k==='lompat'){bekas(A.x,A.y);if(e.k==='lompat')gerak($('#lp'),[{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:ms*.95,easing:'ease-in-out'});A.x=e.x;A.y=e.y;taruh(e.x,e.y,A.ang,ms*.85);sfx(e.k);
    if(e.kr>=0)nanti(()=>{sfx('kristal');$(`[data-kr="${e.kr}"]`)?.classList.add('hil')},ms*.6)}
  else if(e.k==='belok'){A.ang+=90*e.arah;taruh(A.x,A.y,A.ang,ms*.7);sfx('belok')}
  else if(e.k==='tabrak'){const dx=DX[e.d]*(e.lompat?90:32),dy=DY[e.d]*(e.lompat?90:32);sfx('tabrak');gerak($('#rb'),[{translate:'0 0'},{translate:`${dx}% ${dy}%`},{translate:'0 0'},{translate:`${dx/4}% ${dy/4}%`},{translate:'0 0'}],{duration:480})}
  else if(e.k==='panggil')sfx('panggil')}

// ---------- papan perintah ----------
const daftar=k=>{if(k==='u')return G.prog.utama;if(k==='j')return G.prog.jurus;let r;const c=L=>{for(const b of L){if(String(b.id)===k)r=b.isi;if(b.isi)c(b.isi)}};c(G.prog.utama);c(G.prog.jurus);return r};
const letak=id=>{let r;const c=(L,k)=>L.forEach((b,i)=>{if(b.id===id)r={L,k,i,b};if(b.isi)c(b.isi,String(b.id))});c(G.prog.utama,'u');c(G.prog.jurus,'j');return r};
const wd=t=>'NUbpw'.includes(t);
const LBL={N:'Ulangi',U:'Ulangi sampai 🚩',b:'Jika di biru',p:'Jika di pink',w:'Jika depan tertutup'};
function htmlL(L,k){const slot=(i,akhir)=>k==null?'':`<button class="slot ${akhir?'ak':''} ${G.cur.l===k&&G.cur.i===i?'cur':''}" data-l="${k}" data-i="${i}" aria-label="Tempat perintah"></button>`;
  return L.map((b,i)=>slot(i)+(b.isi?`<div class="wd t${b.t}" data-id="${b.id}"><div class="kp">${ikon(b.t)}<span>${LBL[b.t]}</span>${b.t==='N'?`<button class="an" data-n="${b.id}" aria-label="Ulangi ${b.n} kali, ketuk untuk mengganti">${b.n}×</button>`:''}</div><div class="is">${htmlL(b.isi,k==null?null:String(b.id))}</div></div>`:`<div class="bl t${b.t}" data-id="${b.id}" aria-label="${NAMA_P[b.t]}">${ikon(b.t)}</div>`)).join('')+slot(L.length,true)}
function gambarProg(){if(!G)return;const j=G.c.palet.includes('F');
  const a=$('#jl').scrollTop;
  $('#jl').innerHTML=`<div class="jalur" data-j="u"><b class="lb">Program</b>${htmlL(G.prog.utama,'u')}</div>${j?`<div class="jalur jr" data-j="j"><b class="lb">⭐ Isi Jurus</b>${htmlL(G.prog.jurus,'j')}</div>`:''}`;$('#jl').scrollTop=a;
  if(G.sel)$(`#jl [data-id="${G.sel}"]`)?.classList.add('sel');if(G.salah)$(`#jl [data-id="${G.salah}"]`)?.classList.add('salah');
  const n=hitung(G.prog);$('#gp').innerHTML=`🧩 ${n}/${G.c.par}<span> perintah</span>`;$('#gp').classList.toggle('lbh',n>G.c.par);$('#ur').disabled=!G.undo.length;$('#hp').disabled=!n;
  $('#jl').querySelectorAll('.an').forEach(b=>b.onclick=e=>{e.stopPropagation();if(G.run)return;pilihAngka(+b.dataset.n)});
  $('#jl .slot.cur')?.scrollIntoView({block:'nearest'})}
function ubah(f){if(G.run)henti();if(G.usai){setUlang()}G.salah=null;G.undo.push(JSON.stringify([G.prog,G.cur]));if(G.undo.length>60)G.undo.shift();f();gambarProg()}
function tambah(t,l,i){if(hitung(G.prog)>=30)return toast('Programnya sudah penuh. Coba pakai perintah yang lebih hemat.');
  if(t==='F'&&dalamJurus(l))return toast('Jurus tidak bisa memanggil dirinya sendiri.');
  ubah(()=>{const b=blok(t,3);daftar(l).splice(i,0,b);G.sel=null;G.cur=b.isi?{l:String(b.id),i:0}:{l,i:i+1}});sfx('pasang')}
const dalamJurus=k=>{if(k==='j')return true;if(k==='u')return false;let r=false;const c=L=>L.forEach(b=>{if(String(b.id)===k)r=true;if(b.isi)c(b.isi)});c(G.prog.jurus);return r};
const adaF=b=>b.t==='F'||(b.isi||[]).some(adaF);
function hapus(id){const p=letak(id);if(!p)return;ubah(()=>{p.L.splice(p.i,1);G.sel=null;G.cur={l:p.k,i:p.i}});sfx('buang')}
function geser(id,l,i){const p=letak(id);if(!p)return;if(adaF(p.b)&&dalamJurus(l))return toast('Jurus tidak bisa memanggil dirinya sendiri.');
  if(p.k===l&&(i===p.i||i===p.i+1))return;ubah(()=>{const T=daftar(l);p.L.splice(p.i,1);if(p.k===l&&i>p.i)i--;T.splice(i,0,p.b);G.sel=null;G.cur={l,i:i+1}});sfx('pasang')}
function pilihAngka(id){const b=letak(id).b;modal(`<h2>Ulangi berapa kali?</h2><div class="nums">${[2,3,4,5,6,7,8,9].map(n=>`<button data-v="${n}" class="${n===b.n?'on':''}">${n}</button>`).join('')}</div>`);on('[data-v]',x=>{tutup();if(+x.dataset.v!==b.n)ubah(()=>{letak(id).b.n=+x.dataset.v})})}
// seret dan ketuk
let D=null;
function ikatSeret(){const T=$('#krj');T.onpointerdown=e=>{if(!G||G.run&&!e.target.closest('.pal'))return;const pl=e.target.closest('.pal [data-t]'),bl=e.target.closest('#jl [data-id]');if(e.target.closest('.an')||(!pl&&!bl)||D)return;
    D={pid:e.pointerId,x:e.clientX,y:e.clientY,t:pl&&pl.dataset.t,id:bl&&+bl.dataset.id,el:pl||bl,aktif:false}}}
addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.pid)return;if(!G){D=null;return}
  if(!D.aktif){if(Math.hypot(e.clientX-D.x,e.clientY-D.y)<11)return;D.aktif=true;if(G.run)henti();if(D.id&&!D.el.isConnected)D.el=$(`#jl [data-id="${D.id}"]`);if(!D.el){D=null;return}const g=D.g=document.createElement('div');g.className='hantu';const c=D.el.cloneNode(true);g.appendChild(c);document.body.appendChild(g);if(D.id)D.el.classList.add('angkat');$('#krj').classList.add('seret')}
  D.g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const r=$('#jl').getBoundingClientRect();let best=null,bd=1e9;
  D.dalam=e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-30&&e.clientY<r.bottom+16;
  let kot=null;$('#jl').querySelectorAll('.is').forEach(k=>{if(D.id&&D.el.contains(k))return;const q=k.getBoundingClientRect();if(e.clientX>=q.left&&e.clientX<=q.right&&e.clientY>=q.top&&e.clientY<=q.bottom)kot=k});
  if(D.dalam)$('#jl').querySelectorAll('.slot').forEach(s=>{if(D.id&&D.el.contains(s)||kot&&s.parentElement!==kot)return;const q=s.getBoundingClientRect(),dy=Math.max(q.top-e.clientY,0,e.clientY-q.bottom),dx=(q.left+Math.min(q.width,30)/2)-e.clientX,d=Math.hypot(dx,dy*2.2);if(d<bd){bd=d;best=s}});
  if(best!==D.s){D.s?.classList.remove('tuju');best?.classList.add('tuju');D.s=best}
  D.g.classList.toggle('buang',!!D.id&&!D.dalam)});
function lepas(e){if(!D||e.pointerId!==D.pid)return;const d=D;D=null;if(!d.aktif)return;d.g.remove();$('#krj')?.classList.remove('seret');d.el.classList.remove('angkat');d.s?.classList.remove('tuju');JEDA=performance.now();if(!G||e.type==='pointercancel')return;
  if(d.s){const l=d.s.dataset.l,i=+d.s.dataset.i;d.t?tambah(d.t,l,i):geser(d.id,l,i)}else if(d.id&&!d.dalam)hapus(d.id)}
let JEDA=0;addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
function ketukProg(e){if(performance.now()-JEDA<120||!G||G.run)return;const s=e.target.closest('.slot'),b=e.target.closest('[data-id]');if(e.target.closest('.an'))return;
  if(s){G.cur={l:s.dataset.l,i:+s.dataset.i};G.sel=null}
  else if(b){const id=+b.dataset.id,p=letak(id);if(b.classList.contains('wd')&&e.target.closest('.is')===b.querySelector('.is')){G.cur={l:String(id),i:p.b.isi.length};G.sel=null}else{G.sel=G.sel===id?null:id;G.cur={l:p.k,i:p.i+1}}}
  else{const j=e.target.closest('.jalur');if(!j)return;G.cur={l:j.dataset.j,i:daftar(j.dataset.j).length};G.sel=null}
  sfx('tap');gambarProg()}

// ---------- layar permainan ----------
// c: judul, m (peta), sol, palet, par, tema, h (petunjuk), awal (program), selesai(bintang,info), kembali, ulang
function main(c){const P=peta_(c.m);if(c.mood)mood(c.mood);kepala(c.judul,()=>{if(G&&hitung(G.prog)>3&&!G.usai){modal('<h2>Keluar dari labirin?</h2><p>Program yang sudah kamu susun tidak disimpan.</p><div class="row mid"><button class="btn w" id="ya">Ya, keluar</button><button class="btn g" id="tdk">Lanjut main</button></div>');on('#ya',c.kembali);on('#tdk',tutup)}else c.kembali()});
  G={c,P,prog:c.awal?urai(c.awal):{utama:[],jurus:[]},cur:{l:'u',i:0},sel:null,undo:[],coba:0,A:{},cth:false};
  if(!c.awal&&c.palet.includes('F'))G.cur={l:'j',i:0};else if(c.awal)G.cur={l:'u',i:G.prog.utama.length};
  app.innerHTML=`<div class="main" style="--tn:${TEMA[c.tema].tn}"><section class="kiri"><div class="tuj"><span id="gf">🚩 Sampai bendera</span>${P.k.length?`<span id="gk">💎 0/${P.k.length}</span>`:''}<span id="gp"></span></div><div class="wb" id="wb"><div class="bd" id="bd"></div></div><div class="psn" id="ps" role="status"></div></section>
  <section class="krj" id="krj"><div class="jl" id="jl"></div>
   <div class="alat"><button id="hp">⌫ Hapus</button><button id="ur">↶ Urungkan</button><button id="ks">Kosongkan</button><button id="bt">💡 Bantuan</button></div>
   <div class="pal">${c.palet.map(t=>`<button class="pb t${t}" data-t="${t}">${ikon(t)}<span>${NAMA_P[t]}</span></button>`).join('')}</div>
   <div class="lari"><button class="btn w s" id="cp" aria-label="Kecepatan robot"></button><button class="btn w s" id="sl">👣 Satu langkah</button><button class="btn g" id="go"></button></div></section></div>`;
  pasangPapan(P,c.tema);$('#jl').onclick=ketukProg;ikatSeret();
  document.querySelectorAll('.pal [data-t]').forEach(b=>b.onclick=()=>{if(performance.now()-JEDA<120||!G)return;if(G.run)henti();let k=daftar(G.cur.l)?G.cur:null;if(!k||b.dataset.t==='F'&&dalamJurus(k.l))k={l:'u',i:G.prog.utama.length};tambah(b.dataset.t,k.l,k.i)});
  $('#hp').onclick=()=>{if(G.sel)return hapus(G.sel);const L=daftar(G.cur.l);if(L&&G.cur.i>0)hapus(L[G.cur.i-1].id);else if(!'uj'.includes(G.cur.l))hapus(+G.cur.l);else toast('Ketuk perintah yang mau dihapus.')};
  $('#ur').onclick=()=>{if(G.run)henti();const u=G.undo.pop();if(!u)return;[G.prog,G.cur]=JSON.parse(u);G.sel=G.salah=null;setUlang();sfx('tap');gambarProg()};
  $('#ks').onclick=()=>{if(!hitung(G.prog))return;ubah(()=>{G.prog=c.awal?urai(c.awal):{utama:[],jurus:[]};G.cur={l:c.palet.includes('F')&&!c.awal?'j':'u',i:0};G.sel=null});sfx('buang')};
  if(c.awal)$('#ks').textContent='Ulang dari awal';
  $('#bt').onclick=()=>{sfx('tap');bantuan()};
  $('#cp').onclick=()=>{S.cepat=(S.cepat+1)%3;save();sfx('tap');labelCepat()};labelCepat();
  $('#go').onclick=()=>{sfx('tap');G.play?henti():mulai(true)};$('#sl').onclick=()=>mulai(false);
  setUlang();gambarProg();tombol();if(c.pesan)pesan(c.pesan,'')}
const CEPAT=[['🐢 Pelan',900],['🤖 Sedang',560],['⚡ Cepat',250]];
const labelCepat=()=>{$('#cp').textContent=CEPAT[S.cepat][0]};
const tombol=()=>{const b=$('#go');if(!b)return;b.textContent=G.play?'⏹ Berhenti':G.run?'▶ Lanjutkan':'▶ Jalankan!';b.className='btn '+(G.play?'':'g')};
function pesan(t,k){const p=$('#ps');if(!p)return;p.hidden=!t&&!G;p.className='psn '+(k||'')+(t?'':' ksg');p.innerHTML=t}
function setUlang(){G.usai=false;G.it=null;const s=G.P.s;G.A={x:s.x,y:s.y,ang:s.d*90};taruh(s.x,s.y,s.d*90,0);$('#jj').innerHTML='';G.K=0;document.querySelectorAll('.kr').forEach(e=>e.classList.remove('hil'));if($('#gk'))$('#gk').textContent=`💎 0/${G.P.k.length}`;$('#gk')?.classList.remove('ok');$('#gf').classList.remove('ok');pesan('')}
function henti(){G.run=G.play=false;sorot(null);setUlang();tombol()}
function sorot(b){document.querySelectorAll('#jl .jln').forEach(e=>e.classList.remove('jln'));if(!b)return;const e=$(`#jl [data-id="${b.id}"]`);if(e){e.classList.add('jln');const j=$('#jl'),r=e.getBoundingClientRect(),q=j.getBoundingClientRect();if(r.top<q.top||r.bottom>q.bottom)j.scrollTop+=r.top-q.top-40}}
function mulai(play){if(!hitung(G.prog)||!G.prog.utama.length){sfx('no');return pesan(G.prog.jurus.length?'Isi Jurus sudah ada. Sekarang pasang tombol Jurus di Program supaya robot memakainya.':'Programnya masih kosong. Ketuk perintah di bawah untuk mulai menyusun.','')}
  if(!G.run){setUlang();G.salah=null;G.sel=null;gambarProg();G.it=jalankan(G.P,G.prog);G.run=true}
  G.play=play;tombol();if(!G.sibuk)detak()}
function detak(){if(!G||!G.run)return;const ms=CEPAT[S.cepat][1],s=G.it.next();if(s.done)return akhir(s.value);
  const e=s.value;sorot(e.b);animasi(e,G.A,ms);if(e.kr>=0){G.K++;const n=G.K,q=G.it;nanti(()=>{const k=$('#gk');if(k&&G&&G.it===q){k.textContent=`💎 ${n}/${G.P.k.length}`;k.classList.toggle('ok',n===G.P.k.length)}},ms*.6)}
  if(e.k==='tabrak')G.tb=e;
  const lama=['cek','putar','panggil'].includes(e.k)?ms*.55:e.k==='tabrak'?520:ms;
  const g=G,it=G.it;g.sibuk=true;nanti(()=>{g.sibuk=false;if(G!==g||!g.run)return;if(g.it!==it)return detak();if(g.play||e.k==='tabrak')detak();else{const q=g.P.f;if(q&&g.A.x===q.x&&g.A.y===q.y)detak()}},lama)}
function akhir(r){G.run=G.play=false;G.usai=true;sorot(null);tombol();
  if(r.r==='menang')return menang(r);
  G.coba++;stat().coba++;save();
  if(r.r==='tabrak'){G.salah=G.tb.b.id;gambarProg();pesan(G.tb.apa==='lubang'?'Ups, hampir jatuh ke lubang! Lihat perintah yang merah.':'Aduh, robot menabrak! Lihat perintah yang merah, lalu perbaiki.','no')}
  else if(r.r==='habis')pesan('Robot berputar-putar terus sampai baterainya lemas. Coba ubah perintah di dalam Ulangi.','no');
  else pesan('Perintahnya habis, tapi robot belum sampai bendera. Tambah perintahnya, ya!','no');
  if(r.r!=='tabrak')sfx('no');if(G.coba===3&&$('#bt'))$('#bt').classList.add('denyut')}
function menang(r){const c=G.c,n=hitung(G.prog),semua=r.k===G.P.k.length,hemat=n<=c.par;$('#gf').classList.add('ok');
  let b=1+semua+hemat;if(G.cth)b=Math.min(b,2);const cth=G.cth,h=stat();h.menang++;h.kristal+=r.k;catat('level');if(r.k)catat('kristal',r.k);if(b===3)catat('tiga');
  const o=c.selesai(b,{n});baut(o.dapat);save();sfx('menang');gerak($('#lp'),[{transform:'rotate(0)'},{transform:'rotate(360deg) scale(1.2)'},{transform:'rotate(720deg)'}],{duration:900});
  nanti(()=>{if(b===3)confetti();modal(`<div class="pic kecil">${robotku({ang:true,m:'senang',u:'tawa'})}</div><h2>${b===3?'Sempurna!':'Robot sampai!'}</h2><div class="stars" aria-label="${b} dari 3 bintang">${bint(b)}</div>
   <ul class="cek"><li class="y">Sampai di bendera</li>${G.P.k.length?`<li class="${semua?'y':''}">Kristal terkumpul: ${r.k} dari ${G.P.k.length}</li>`:''}<li class="${hemat?'y':''}">${hemat?`Program hemat: ${n} perintah`:`Kamu memakai ${n} perintah. Bisa dengan ${c.par}?`}</li>${cth?'<li>Memakai bantuan contoh, jadi paling banyak 2 bintang</li>':''}</ul>
   <p><b>🔩 +${o.dapat} baut</b></p>${(o.teks||[]).map(t=>`<p><b>${t}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="ul">${o.ulang||'Main lagi'}</button><button class="btn g" id="nx">${o.lanjut[0]}</button></div>`);on('#ul',c.ulang);on('#nx',o.lanjut[1])},950)}
function bantuan(){$('#bt').classList.remove('denyut');const c=G.c;modal(`<h2>Butuh bantuan?</h2><p>${c.h}</p><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button></div>
  <div class="bts">${c.sol?'<button class="btn b" id="jl2">👀 Tunjukkan jalannya</button><button class="btn y" id="ct">🧩 Pasang contoh, sisakan satu perintah</button>':''}<button class="btn g" id="x">Aku coba sendiri</button></div>${c.sol?'<p class="soft">Kalau memakai contoh, bintangnya paling banyak 2.</p>':''}`);
  on('#bc',()=>baca(c.h));on('#x',tutup);
  on('#jl2',()=>{tutup();if(G.run)henti();setUlang();const h=hasil(G.P,urai(c.sol));let x=G.P.s.x,y=G.P.s.y,i=0;for(const e of h.jejak)if(e.k==='maju'||e.k==='lompat'){const d=document.createElement('div');d.className='el tnj';d.style.cssText=`--cx:${e.x};--cy:${e.y};animation-delay:${i++*90}ms`;d.innerHTML=`<i style="--dx:${(x-e.x)};--dy:${(y-e.y)}"></i>`;$('#jj').appendChild(d);x=e.x;y=e.y}});
  on('#ct',()=>{tutup();G.cth=true;ubah(()=>{const p=urai(c.sol),A=[];const k=L=>L.forEach((b,i)=>b.isi?k(b.isi):A.push([L,i,b]));k(p.utama);k(p.jurus);const [L,i]=pick(A.length>1?A.slice(1):A);L.splice(i,1);G.prog=p;G.sel=null;G.cur={l:'u',i:p.utama.length}});pesan('Ada satu perintah yang hilang dari program ini. Coba jalankan, lalu cari tempatnya!','')})}

// ---------- labirin hari ini ----------
function harian(){const d=hari(),r=acakan(bibit('labirin'+d));let m,sol;for(let i=0;i<60;i++){m=acakPeta(r,tegak()?6:7,6,10+Math.floor(r()*4),{lubang:1+Math.floor(r()*2),kristal:3,buntu:6});sol=cari(peta_(m));if(sol&&sol.length>=9&&sol.length<=20)break}
  main({judul:'Labirin Hari Ini',m,sol,palet:urut([...'MLRJN']),par:sol.length,tema:bibit(d)%6,mood:'cepat',h:'Ikuti jalan dari robot sampai bendera. Selesaikan sampai kristal pertama dulu, jalankan, lalu tambah perintah berikutnya.',kembali:()=>pindah(peta),ulang:()=>pindah(harian),
   pesan:S.hariIni===d?'Labirin hari ini sudah kamu selesaikan. Besok ada labirin baru!':'Labirin ini hanya ada hari ini. Besok jalannya berubah!',
   selesai(b){const baru=S.hariIni!==d;S.hariIni=d;catat('harian');return {dapat:baru?12+b*2:2,teks:baru?['☄️ Labirin baru datang lagi besok.']:[],lanjut:['Lihat peta',()=>pindah(peta)]}}})}

// ---------- cari kutu ----------
function rusak(sol){const p=urai(sol),A=[];const k=L=>L.forEach((b,i)=>{A.push([L,i,b]);if(b.isi)k(b.isi)});k(p.utama);k(p.jurus);const [L,i,b]=pick(A);
  if(b.t==='N')b.n=Math.max(2,b.n+pick([-1,1,-2]));else if(b.t==='L')L[i]=blok('R');else if(b.t==='R')L[i]=blok('L');else if(b.t==='J')L[i]=blok('M');else if(b.t==='M')L[i]=blok(pick(['L','R']));else return null;return tulis(p)}
function cariKutu(){let m,sol,awal,tema=0,palet;const n=S.kutu;const kolam=PLANET.flatMap((p,i)=>i<2?[]:p.lv.map((l,j)=>({...l,i,j}))).filter(l=>sel(l.i,l.j));
  for(let t=0;t<300;t++){if(kolam.length&&n%2){const l=pick(kolam);m=l.m;sol=l.s;tema=l.i}else{const lb=n>2||sel(1,0)?1:0;m=acakPeta(Math.random,5,5,Math.min(6+Math.floor(n/2),11),{lubang:lb,kristal:2,buntu:4});sol=cari(peta_(m),!!lb);tema=n%6}
    if(!sol)continue;awal=rusak(sol);if(!awal||awal===sol)continue;const P=peta_(m),h=hasil(P,urai(awal));if(h.r!=='menang')break;awal=null}
  if(!awal){m='>*.F';sol='MMM';awal='MLM'}
  palet=urut([...new Set('MLR'+sol.replace(/\d/g,'N').replace('*','U').replace(/[\[\]|]/g,''))]);
  main({judul:'Cari Kutu',m,sol,awal,palet,par:hitung(urai(sol)),tema,mood:'mesin',h:'Tekan 👣 Satu langkah berkali-kali. Perhatikan perintah mana yang membuat robot salah jalan pertama kali, lalu ganti.',kembali:()=>pindah(peta),ulang:()=>pindah(cariKutu),
   pesan:'🐞 Satu perintah di program ini salah. Jalankan, cari kutunya, lalu perbaiki!',
   selesai(b){S.kutu++;catat('kutu');return {dapat:4+b*2,teks:[`🐞 ${S.kutu} robot sudah kamu perbaiki.`],ulang:'Robot lain',lanjut:['Lihat peta',()=>pindah(peta)]}}})}

// ---------- tebak langkah ----------
function tebak(){mood('cepat');let no=0,benar=0;const N=5;kepala('Tebak Langkah',()=>pindah(peta));
  const soal=()=>{no++;const lv=no+(S.tebak>3?2:S.tebak>0?1:0);let m,pr,h,P;for(let t=0;t<900;t++){const g=[...Array(5)].map(()=>[...'.....']);for(let i=0;i<4;i++)g[ri(0,4)][ri(0,4)]='#';const y=ri(0,4),x=ri(0,4);g[y][x]=pick([...'^>v<']);m=g.map(r=>r.join('')).join('/');
      const u=sel(2,1)&&no>=4;if(u)pr=`${ri(2,3)}[${pick(['MR','ML','MMR','MML','MRML','MLMR'])}]`+pick(['','M','LM','RM']);else{pr='M';while(pr.length<2+lv){const c=pick([...'MMMLR']);if('LR'.includes(c)&&'LR'.includes(pr[pr.length-1]))continue;pr+=c}if(!pr.endsWith('M')||!/[LR]/.test(pr))continue}
      P=peta_(m);h=hasil(P,urai(pr));if(h.r==='selesai'&&(h.x!==P.s.x||h.y!==P.s.y))break;h=null}
    if(!h){m='>..../...../...../...../.....';pr='MMRM';P=peta_(m);h=hasil(P,urai(pr))}
    app.innerHTML=`<div class="main tbk" style="--tn:${TEMA[no%6].tn}"><section class="kiri"><div class="wb" id="wb"><div class="bd" id="bd"></div></div></section><section class="krj" id="krj"><div class="isi"><b class="soft">Soal ${no} dari ${N}</b><h2>Di petak mana robot berhenti?</h2><p>Bacalah programnya dan bayangkan jalannya. Setelah itu ketuk satu petak.</p>${contohProg(urai(pr))}<div class="legen"><span><i style="background:${KIRI}"></i>kiri robot</span><span><i style="background:${KANAN}"></i>kanan robot</span></div><div id="ps" class="psn" role="status" hidden></div><div class="row mid" id="lj"></div></div></section></div>`;
    pasangPapan(P,no%6);const A={x:P.s.x,y:P.s.y,ang:P.s.d*90};taruh(A.x,A.y,A.ang,0);let kunci=false;
    const B=$('#bd');for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(P.g[y][x]!=='#'){const b=document.createElement('button');b.className='el tbb';b.style.cssText=`--cx:${x};--cy:${y}`;b.setAttribute('aria-label',`Baris ${y+1}, kolom ${x+1}`);b.dataset.xy=x+','+y;B.appendChild(b);
      b.onclick=()=>{if(kunci)return;kunci=true;b.classList.add('pil');sfx('tap');let i=0;const lgk=()=>{const e=h.jejak[i++];if(e){animasi(e,A,460);return nanti(lgk,['cek','putar'].includes(e.k)?40:480)}
          const ok=x===h.x&&y===h.y;if(ok){benar++;b.classList.add('ok');sfx('ok')}else{b.classList.add('bad');$(`[data-xy="${h.x},${h.y}"]`).classList.add('ok');sfx('no')}
          pesan(ok?pick(['Tepat sekali!','Tebakanmu benar!','Hebat, kamu bisa membaca program!']):'Belum tepat. Petak hijau adalah tempat robot berhenti. Ingat, belok tidak membuat robot berpindah petak.',ok?'ya':'no');
          $('#lj').innerHTML=`<button class="btn g" id="nx">${no<N?'Soal berikutnya':'Lihat hasil'}</button>`;on('#nx',()=>no<N?soal():usai())};lgk()}}};
  const usai=()=>{const k=2+benar*2;S.tebak++;baut(k);catat('tebak');save();sfx('menang');if(benar===N)confetti();modal(`<div class="pic kecil">${robotku({ang:true,m:'senang',u:'tawa'})}</div><h2>${benar} dari ${N} tebakan tepat!</h2><p>${benar===N?'Kamu bisa membaca pikiran robot!':'Coba gerakkan jarimu mengikuti perintah satu per satu.'}</p><p><b>🔩 +${k} baut</b></p><div class="row mid"><button class="btn w" id="x">Lihat peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(peta));on('#lg',()=>pindah(tebak))};
  soal()}

// ---------- buat labirin ----------
const KOSONG='#######/#######/#######/#>...F#/#######/#######/#######';
function halBuat(){mood('taman');kepala('Buat Labirin',()=>pindah(peta));app.innerHTML=`<div class="page"><h2>Bengkel labirinmu</h2><p class="soft">Rancang jalan, lubang, kristal, dan ubin warna. Setelah itu mainkan, atau minta Ayah dan Ibu mencobanya.</p><div class="lbs">${S.buat.map((b,i)=>`<div><div class="mini" style="background:${TEMA[b.t].tn}">${miniPeta(b.m,b.t)}</div><b>${aman(b.n)}</b><small>${b.ok?'Sudah pernah diselesaikan ✓':'Belum pernah diselesaikan'}</small><div class="row mid"><button class="btn g s" data-m="${i}">Main</button><button class="btn w s" data-e="${i}">Ubah</button></div></div>`).join('')}${S.buat.length<8?'<button id="br" class="baru"><i>➕</i>Labirin baru</button>':''}</div></div>`;
  on('[data-m]',b=>{const i=+b.dataset.m;if(!cari(peta_(S.buat[i].m)))return toast('Labirin ini belum punya jalan ke bendera. Ubah dulu, ya.');pindah(()=>mainBuat(i))});on('[data-e]',b=>pindah(()=>ubahLab(+b.dataset.e)));on('#br',()=>{S.buat.push({n:'Labirin '+(S.buat.length+1),m:KOSONG,t:S.buat.length%6});save();pindah(()=>ubahLab(S.buat.length-1))})}
function miniPeta(m,t){const P=peta_(m);const at=(o,s)=>o?s.replace('<svg',`<svg x="${o.x*100}" y="${o.y*100}" width="100" height="100"`):'';return papan(P,t).replace('</svg>',P.k.map(k=>at(k,KRISTAL)).join('')+at(P.f,BENDERA)+(P.s?`<g transform="rotate(${P.s.d*90} ${P.s.x*100+50} ${P.s.y*100+50})">${at(P.s,robotAtas(cw()))}</g>`:'')+'</svg>')}
function mainBuat(i){const b=S.buat[i],m=potong(b.m),P=peta_(m),sol=cari(P);main({judul:aman(b.n),m,sol,palet:urut([...'MLRJNFU'+(/[bB]/.test(m)?'b':'')+(/[pP]/.test(m)?'p':'')+'w']),par:sol.length,tema:b.t,mood:'taman',h:'Ini labirin buatanmu. Ikuti jalan yang kamu rancang, satu bagian dulu.',kembali:()=>pindah(halBuat),ulang:()=>pindah(()=>mainBuat(i)),
   selesai(){const baru=!b.ok;b.ok=true;catat('buat');return {dapat:baru?10:2,teks:baru?['🏗️ Labirinmu terbukti bisa diselesaikan!']:[],lanjut:['Bengkel labirin',()=>pindah(halBuat)]}}})}
function ubahLab(i){const L=S.buat[i];let g=L.m.split('/').map(r=>[...r]),al='.';kepala('Rancang Labirin',()=>pindah(halBuat));
  const AL=[['.','Jalan',''],['#','Tembok',''],['o','Lubang',''],['*','Kristal',''],['b','Ubin biru',''],['p','Ubin pink',''],['s','Robot',''],['F','Bendera','']];
  const gb={'.':`<i style="background:${TEMA[0].ub}"></i>`,'#':'<i style="background:#7a869e"></i>',o:'<i style="background:#2c2340;border-radius:50%"></i>','*':KRISTAL,b:'<i style="background:#3f9bff"></i>',p:'<i style="background:#ff6fae"></i>',s:robotAtas(cw()),F:BENDERA};
  app.innerHTML=`<div class="main ubh" style="--tn:${TEMA[L.t].tn}"><section class="kiri"><div class="wb" id="wb"><div class="bd" id="bd"></div></div></section><section class="krj"><div class="isi"><h3>Pilih bahan, lalu ketuk atau usap petaknya</h3><div class="bhn">${AL.map(a=>`<button data-a="${a[0]}">${gb[a[0]]}<span>${a[1]}</span></button>`).join('')}</div><p class="soft">Ketuk robot sekali lagi untuk memutarnya.</p><h3>Planet</h3><div class="warna">${TEMA.map((t,k)=>`<button data-w="${k}" style="background:${t.tn}" aria-label="${PLANET[k].n}"></button>`).join('')}</div>
   <div id="ps" class="psn" role="status" hidden></div><div class="row mid"><button class="btn w s" id="ac">🎲 Acak</button><button class="btn w s" id="hl">🗑 Hapus</button><button class="btn g" id="ck">▶ Mainkan</button></div></div></section></div>`;
  const cari_=c=>{for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(c.includes(g[y][x]))return [x,y]};
  const simpan=()=>{const m=g.map(r=>r.join('')).join('/');if(m!==L.m){L.m=m;L.ok=false}save()};
  const gambar=()=>{$('#bd').innerHTML=miniPeta(g.map(r=>r.join('')).join('/'),L.t)+'<div class="kisi"></div>';document.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a===al));document.querySelectorAll('[data-w]').forEach(b=>b.classList.toggle('on',+b.dataset.w===L.t));$('.main').style.setProperty('--tn',TEMA[L.t].tn)};
  UKUR=()=>{const w=$('#wb');if(!w||!$('.ubh'))return;const s=Math.floor(Math.min(w.clientWidth-20,w.clientHeight-20)/7);const B=$('#bd');B.style.setProperty('--s',s+'px');B.style.width=B.style.height=s*7+'px'};
  gambar();UKUR();let cat=null,last='';
  const kuas=(e,awal)=>{const r=$('#bd').getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*7),y=Math.floor((e.clientY-r.top)/r.height*7);if(x<0||y<0||x>6||y>6||(!awal&&last===x+','+y))return;last=x+','+y;const c=g[y][x],bot='^>v<'.includes(c);
    if(al==='s'){if(bot){if(awal)g[y][x]='^>v<'['^>v<'.indexOf(c)+1]||'^'}else if(c!=='F'){const [a,b]=cari_('^>v<'),d=g[b][a];g[b][a]='.';g[y][x]=d}}
    else if(al==='F'){if(!bot&&c!=='F'){const [a,b]=cari_('F');g[b][a]='.';g[y][x]='F'}}
    else if(bot||c==='F'){if(awal)toast('Pindahkan robot atau bendera dulu.')}
    else if(al==='*'){const n=g.flat().filter(k=>'*BP'.includes(k)).length;if('*BP'.includes(c)){if(awal)g[y][x]=c==='*'?'.':c.toLowerCase()}else if(n>=6)toast('Paling banyak 6 kristal, ya.');else g[y][x]=c==='b'?'B':c==='p'?'P':'*'}
    else g[y][x]=al;if(awal)sfx('pasang');pesan('');simpan();gambar()};
  const B=$('#bd');B.onpointerdown=e=>{cat=e.pointerId;last='';try{B.setPointerCapture(cat)}catch(_){}kuas(e,true)};B.onpointermove=e=>{if(cat===e.pointerId)kuas(e,false)};B.onpointerup=B.onpointercancel=()=>{cat=null};
  on('[data-a]',b=>{al=b.dataset.a;gambar()});on('[data-w]',b=>{L.t=+b.dataset.w;save();gambar()});
  on('#ac',()=>{const m=acakPeta(Math.random,7,7,ri(9,14),{lubang:ri(0,2),kristal:3,buntu:5}).split('/');g=[...Array(7)].map((_,y)=>[...Array(7)].map((_,x)=>(m[y]||'')[x]||'#'));simpan();gambar()});
  on('#hl',()=>{modal(`<h2>Hapus ${aman(L.n)}?</h2><p>Labirin yang dihapus tidak bisa dikembalikan.</p><div class="row mid"><button class="btn" id="ya">Hapus</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{S.buat.splice(i,1);save();pindah(halBuat)})});
  on('#ck',()=>{simpan();if(!cari(peta_(L.m))){sfx('no');return pesan('Robot belum bisa mengambil semua kristal dan sampai ke bendera. Sambungkan jalannya dulu, ya.','no')}pindah(()=>mainBuat(i))})}

// ---------- misi, kotak, koleksi ----------
function halMisi(){mood('peta');const h=misi(),semua=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',()=>pindah(peta));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu kotak robot gratis.</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 🔩 10</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:18px 0"><button class="btn y" id="pk" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Kotak hari ini sudah dibuka':'🎁 Buka kotak misi'}</button></div>
  <h3>Cap penjelajah</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu piala. Capmu tidak pernah hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?'🤖':''}</span>`).join('')}<span class="${isi===5?'on':''}">${PIALA[Math.min(5,Math.max(0,isi===5?S.cap/5-1:Math.floor(S.cap/5)))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;baut(10);sfx('koin');save();halMisi()});
  on('#pk',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();kotak(true,()=>{halMisi();if(md){confetti();modal(`<div style="font-size:110px;line-height:1.2">${PIALA[S.cap/5-1]}</div><h2>Piala baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn g" id="x">Hore!</button></div>`);on('#x',tutup)}})})}
const KOTAK=b=>`<svg viewBox="0 0 200 180"><path d="M24 74H176V164Q176 172 168 172H32Q24 172 24 164Z" fill="#3b8fd6"/><path d="M100 74H176V164Q176 172 168 172H100Z" fill="#2f78b8"/><path d="M84 74H116V172H84Z" fill="#ffd23f"/><g ${b?'transform="translate(-14 -40) rotate(-14 20 74)"':''}><path d="M14 46H186V78H14Z" fill="#58aef0"/><path d="M84 46H116V78H84Z" fill="#ffb52e"/><path d="M100 46Q60 44 62 22Q72 4 100 46Q128 4 138 22Q140 44 100 46Z" fill="#ff5a5f"/></g><circle cx="100" cy="122" r="17" fill="#fff"/><path d="M91 122H109M100 113V131" stroke="#8b98b0" stroke-width="6" stroke-linecap="round"/></svg>`;
function kotak(gratis,sesudah){const sisa=STIK.filter(s=>!S.st.includes(s.id));if(!sisa.length){if(gratis){baut(20);save();toast('Semua stiker sudah lengkap! Kamu mendapat 20 baut.')}return sesudah()}
  if(!gratis){if(S.baut<20)return toast(`Kumpulkan ${20-S.baut} baut lagi untuk membuka kotak.`);baut(-20)}
  const s=pick(sisa);S.st.push(s.id);const penuh=RSET[s.set].it.every((_,j)=>S.st.includes(s.set*8+j));if(penuh)baut(30);save();
  modal(`<h2>Ketuk kotaknya!</h2><button id="bp" class="pic" aria-label="Buka kotak">${KOTAK(false)}</button>`);
  $('#bp').onclick=()=>{sfx('kotak');$('#bp').disabled=true;$('#bp').innerHTML=KOTAK(true);setTimeout(()=>{confetti();modal(`<div class="pic">${robot(s.r)}</div><h2>${s.n}</h2><p class="soft">Stiker baru untuk halaman ${RSET[s.set].n}</p>${penuh?'<p><b>Satu halaman lengkap! 🔩 +30 baut</b></p>':''}<div class="row mid"><button class="btn g" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();sesudah()})},500)}}
function koleksi(tab){mood('peta');kepala('Koleksi',()=>pindah(peta));
  const isi={stiker:()=>`<div class="row" style="margin-bottom:12px"><button class="btn y" id="bl" ${S.baut<20||S.st.length>=48?'disabled':''}>🎁 Buka kotak (20 baut)</button><span class="soft">Isinya selalu robot yang belum kamu punya.</span></div>${RSET.map((s,i)=>`<h3>${s.n} (${s.it.filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb s8">${s.it.map((x,j)=>{const q=STIK[i*8+j];return S.st.includes(q.id)?`<div style="background:${shade(s.c[j%4],.78)}">${robot(q.r)}${x.n}</div>`:`<div class="no">${robot({...q.r,e:'',sil:true})}Belum ada</div>`}).join('')}</div>`).join('')}`,
   piala:()=>`<p class="soft">Satu piala untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb">${PIALA.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker robot ${S.st.length}/48`],['piala',`Piala ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('.tabs [data-t]',b=>koleksi(b.dataset.t));on('#bl',()=>kotak(false,()=>koleksi('stiker')))}

// ---------- robotku dan orang tua ----------
const pilihWarna=()=>`<div class="warna">${WARNA.map(([n,c],i)=>`<button data-c="${i}" class="${i===S.warna?'on':''}" style="background:${c}" aria-label="${n}"></button>`).join('')}</div>`;
function aku(){mood('peta');kepala('Robotku',()=>pindah(peta));const tb=totBintang(),bk=p=>p<0||tamat(p);
  app.innerHTML=`<div class="page"><div class="rias"><div class="cermin">${robotku({ang:true})}</div><div><h3>Warna</h3>${pilihWarna()}<h3>Hiasan kepala</h3><p class="soft">Selesaikan semua labirin di satu planet untuk membuka hiasan baru.</p><div class="pilih">${HIASAN.map(([k,n,p],i)=>`<button data-h="${i}" class="${i===S.hias?'on':''} ${bk(p)?'':'no'}">${robot({c:cw(),t:k,sil:!bk(p)})}${bk(p)?n:PLANET[p].n}</button>`).join('')}</div>
  <h3>Jejak robot</h3><p class="soft">Bintangmu: ${tb} dari ${NL*18}.</p><div class="pilih jk">${JEJAK.map(([e,n,s],i)=>`<button data-j="${i}" class="${i===S.jejak?'on':''} ${tb>=s?'':'no'}"><span class="em">${tb>=s?e||'•':'🔒'}</span>${tb>=s?n:s+' bintang'}</button>`).join('')}</div></div></div><div class="row mid" style="margin-top:26px"><button class="btn b" id="ot">Halaman orang tua</button></div></div>`;
  const lagi=()=>{save();const y=$('.page').scrollTop;aku();$('.page').scrollTop=y};
  on('[data-c]',b=>{S.warna=+b.dataset.c;lagi()});on('[data-h]',b=>{const i=+b.dataset.h;if(!bk(HIASAN[i][2]))return toast(`Selesaikan 6 labirin di ${PLANET[HIASAN[i][2]].n} dulu, ya!`);S.hias=i;lagi()});on('[data-j]',b=>{const i=+b.dataset.j;if(tb<JEJAK[i][2])return toast(`Kumpulkan ${JEJAK[i][2]-tb} bintang lagi, ya!`);S.jejak=i;lagi()});on('#ot',()=>pindah(ortu))}
function awal(){modal(`<div class="pic">${robotku({ang:true})}</div><h2>Halo, aku robot penjelajah!</h2><p>Aku hanya bergerak kalau kamu memberi perintah. Bantu aku mencari bendera di enam planet, ya!</p><p class="soft">Pilih warnaku dulu:</p>${pilihWarna()}<div class="row mid"><button class="btn g" id="go">Berangkat!</button></div>`);on('[data-c]',b=>{S.warna=+b.dataset.c;save();awal()});on('#go',()=>{S.baru=false;save();pindah(()=>level(0,0))})}
const KEMAMPUAN=['Menyusun perintah berurutan','Merencanakan jalan yang lebih panjang','Menemukan pola dan memakai pengulangan','Membuat kelompok perintah yang bisa dipakai lagi','Memakai syarat jika','Menggabungkan pengulangan, syarat, dan sensor'];
function ortu(){kepala('Halaman Orang Tua',()=>pindah(aku));const h=stat();
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${h.menang}</b>labirin selesai hari ini</div><div><b>${totLv()}/36</b>labirin planet selesai</div><div><b>${totBintang()}/108</b>bintang</div><div><b>${S.kutu}</b>program diperbaiki</div></div>
  <h3>Kemampuan berpikir komputasional</h3><div class="misi" style="margin-top:8px">${PLANET.map((p,i)=>{const n=banyak(i);return `<div><div class="tx">${KEMAMPUAN[i]}<br><span class="soft">${p.n}: ${p.t}</span><div class="bar"><i style="width:${100*n/NL}%"></i></div></div><b>${n?`${n}/${NL}`:'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Cara mendampingi</h3><p>Salah berkali-kali itu wajar, karena mencoba dan memperbaiki adalah inti pelajarannya. Kalau anak buntu, ajak ia memakai tombol Satu langkah dan bertanya, “Di perintah mana robot mulai salah?” Anak yang bingung kiri dan kanan bisa berdiri dan memperagakan gerak robot.</p>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>x.menang+x.coba).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.menang} labirin selesai, ${x.coba} kali memperbaiki</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn b s" id="bk2">${S.buka?'Kunci kembali planet sesuai urutan':'Buka semua planet dan labirin'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua planet terbuka.':'Planet mengikuti urutan lagi.')});
  on('#rs',()=>{modal(`<h2>Hapus semua kemajuan?</h2><p>Bintang, baut, stiker, dan labirin buatan anak di game ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if(app.querySelector('.map,.isle')&&$('#modal').hidden)layar()}},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
layar=peta;peta();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
