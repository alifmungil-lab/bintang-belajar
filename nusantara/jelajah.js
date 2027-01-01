const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-nusantara-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const aman=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// st: stiker (1 biasa, 2 emas) · cap: bintang Kuis Paspor · pus: pusaka · tkj: benar/salah per jenis
let S={koin:0,st:{},cap:{},pus:[],hist:{},tkj:{},har:null,hm:0,di:'jakarta',nama:'',baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{};
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;tutup();diam();MUS.pelan=false;layar=f;f();app.scrollTop=0}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
function confetti(){const e=['⭐','🎉','✨','🌺','🎊','🌴'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h){$('#modal').innerHTML=`<div class="win" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);
const tegak=()=>innerHeight>innerWidth||innerWidth<700;

// ---------- kemajuan ----------
const PV=Object.fromEntries(PROV.map(p=>[p.id,p]));
const punya=(id,j)=>S.st[id+'-'+j]||0,nSt=id=>JN.filter(j=>punya(id,j)).length;
const isiPulau=k=>PROV.filter(p=>p.p===k),nPulau=k=>isiPulau(k).reduce((s,p)=>s+nSt(p.id),0);
const nStik=()=>Object.keys(S.st).length,nCap=()=>Object.keys(S.cap).length;
const gelar=()=>GELAR.filter(g=>nCap()>=g[0]).pop();
const semuaBenda=()=>PROV.flatMap(p=>JN.map(j=>({id:p.id,j,n:p[j].n,p})));
const juga=(id,j)=>JUGA[id+'-'+j]||[];
const kenal=()=>semuaBenda().filter(x=>punya(x.id,x.j));
const stat=()=>S.hist[hari()]=S.hist[hari()]||{ok:0,no:0,st:0};
function nilai(j,ok){const h=stat();h[ok?'ok':'no']++;const v=S.tkj[j]=S.tkj[j]||[0,0];v[ok?0:1]++;if(ok)catat('benar');save()}

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;
    const penuh=nStik()>=PROV.length*4,a=penuh?['benar','kartu']:[['stiker','main'][n%2],['benar','cap'][(n>>>2)%2]];
    S.har={d,ids:[...a,penuh?'asal':['kartu','asal','dengar'][(n>>>4)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length};

// ---------- kepala ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Koin">🪙 <span id="kn">${S.koin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=()=>{sfx('tap');setMusik()}}
function koin(n){S.koin+=n;const k=$('#kn');if(k)k.textContent=S.koin}
function setMusik(){const lama=$('#modal').hidden?null:$('#modal').firstElementChild;const selesai=()=>{if(lama){$('#modal').replaceChildren(lama)}else tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'};
  const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut perjalanan'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',selesai)};isi()}
function yakinKeluar(f){return()=>{modal(`<h2>Berhenti dulu?</h2><p>Permainan ini akan diulang dari awal nanti.</p><div class="row mid"><button class="btn w" id="ya">Ya, keluar</button><button class="btn g" id="tdk">Lanjut main</button></div>`);on('#ya',f);on('#tdk',tutup)}}

// ---------- peta ----------
const KOTAK={semua:[94.8,141.2,-11.2,6.2]};for(const k in PULAU)KOTAK[k]=PULAU[k].kotak;
function bingkai(k,W,H,pad=.06){const [b1,b2,l1,l2]=KOTAK[k],[x1,y1]=LL(b1,l2),[x2,y2]=LL(b2,l1);let w=(x2-x1)*(1+pad*2),h=(y2-y1)*(1+pad*2);if(w/h<W/H)w=h*W/H;else h=w*H/W;return [(x1+x2-w)/2,(y1+y2-h)/2,w,h]}
const RIAK=ulang(46,i=>`<path d="M${(i*137)%980-20} ${(i*83)%420-30}q3 -3 6 0q3 3 6 0" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".4"/>`);
const petaSvg=(v,aktif)=>`<svg class="peta" viewBox="${v.join(' ')}" preserveAspectRatio="none" aria-hidden="true">${RIAK}<path d="${DARAT.tetangga}" fill="#a9c9cf"/>${Object.keys(PULAU).map(k=>`<g class="pl" data-p="${k}" opacity="${aktif&&aktif!==k?.55:1}"><path d="${DARAT[k]}" fill="none" stroke="#bdeef0" stroke-width="5" stroke-linejoin="round" opacity=".55"/><path d="${DARAT[k]}" fill="${shade(PULAU[k].w,-.3)}" transform="translate(0 1.1)"/><path d="${DARAT[k]}" fill="${PULAU[k].w}" stroke="#fff" stroke-width=".7" stroke-linejoin="round"/></g>`).join('')}</svg>`;
const LBL={sumatra:[101.6,-.6],jawa:[110.2,-7.3],kalimantan:[113.8,-.4],balinusa:[119.6,-9],sulawesi:[121,-2.2],maluku:[128.4,-2.6],papua:[137.6,-4.2]};
const persen=(ll,v)=>{const [x,y]=LL(...ll);return [100*(x-v[0])/v[2],100*(y-v[1])/v[3]]};
const label=(v,isi)=>Object.keys(PULAU).map(k=>{const [x,y]=persen(LBL[k],v);return `<button class="lb" data-p="${k}" style="left:${x}%;top:${y}%;--w:${PULAU[k].w}">${isi(k)}</button>`}).join('');
function beranda(){mood('peta');kepala('Keliling Nusantara');misi();const a=siapAmbil();
  app.innerHTML=`<div class="rumahx"><div class="laut" id="lt"></div><div class="daftar">${Object.entries(PULAU).map(([k,p])=>{const L=isiPulau(k),n=nPulau(k),t=L.length*4;return `<button class="kp" data-p="${k}" style="--w:${p.w}"><span class="kpg">${gbr(L[0].id,'rumah')}</span><span class="kpt"><b>${p.n}</b><span class="bar"><i style="width:${100*n/t}%"></i></span><small>${n===t?'Lengkap! ':''}${n} dari ${t} stiker</small></span></button>`}).join('')}</div></div>
  <nav class="dock"><button id="ms" class="${a?'hot':''}"><i>🎯</i>Misi harian${a?`<span class="dot">${a}</span>`:''}</button><button id="al"><i>📔</i>Album stiker${S.koin>=40&&S.pus.length<PUSAKA.length?'<span class="dot">!</span>':''}</button><button id="ps"><i>🛂</i>Paspor</button><button id="kk"><i>🃏</i>Kartu Kembar</button><button id="ta"><i>🧭</i>Tebak Asal</button><button id="or"><i>👨‍👩‍👧</i>Orang tua</button></nav>`;
  const lt=$('#lt'),v=bingkai('semua',lt.clientWidth,lt.clientHeight,.015);const [x,y]=persen(PV[S.di].ll,v);
  lt.innerHTML=petaSvg(v)+label(v,k=>PULAU[k].s||PULAU[k].n)+`<span class="pswt diam" style="left:${x}%;top:${y}%">${pesawat}</span>`;
  on('.lb,.kp',b=>pindah(()=>pulau(b.dataset.p,true)));lt.querySelectorAll('.pl').forEach(g=>g.onclick=()=>{sfx('tap');pindah(()=>pulau(g.dataset.p,true))});
  on('#ms',()=>pindah(halMisi));on('#al',()=>pindah(()=>album(PV[S.di].p)));on('#ps',()=>pindah(paspor));on('#kk',()=>pindah(kembar));on('#ta',()=>pindah(asal));on('#or',()=>pindah(ortu))}
function pulau(k,zoom){const p=PULAU[k],L=isiPulau(k);mood(p.lagu);kepala(p.n,()=>pindah(beranda));
  app.innerHTML='<div class="laut penuh" id="lt"></div>';const lt=$('#lt'),W=lt.clientWidth,H=lt.clientHeight,tj=bingkai(k,W,H,tegak()?.12:.2),aw=bingkai('semua',W,H,.015);
  lt.innerHTML=petaSvg(zoom?aw:tj,k)+`<div class="kartuprov"></div>`;const s=lt.querySelector('.peta');
  const isi=()=>{const cw=tegak()?Math.min(180,Math.max(100,W*.205)):Math.min(190,Math.max(118,W*.17)),ch=cw*1.02,pos=L.map(q=>{const [x,y]=persen(q.ll,tj);const cx=Math.min(100-52*cw/W,Math.max(52*cw/W,x+q.g[0]*(tegak()?1.35:1))),cy=Math.min(100-54*ch/H,Math.max(54*ch/H,y+q.g[1]*(tegak()?.72:1)));return {q,x,y,cx,cy}});
    lt.querySelector('.kartuprov').innerHTML=`<svg class="tali" viewBox="0 0 100 100" preserveAspectRatio="none">${pos.map(o=>`<path d="M${o.x} ${o.y}L${o.cx} ${o.cy}" stroke="#fff" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`
    +pos.map(o=>`<i class="titik" style="left:${o.x}%;top:${o.y}%"></i>`).join('')
    +pos.map(({q,cx,cy})=>`<button class="pv ${nSt(q.id)===4?'penuh':''}" data-i="${q.id}" style="left:${cx}%;top:${cy}%;width:${cw}px">${gbr(q.id,'rumah')}<b>${q.n}</b><span class="tik">${S.cap[q.id]?`<span class="stars s">${bint(S.cap[q.id])}</span>`:JN.map(j=>`<i class="${punya(q.id,j)?'on':''}"></i>`).join('')}</span></button>`).join('')
    +(()=>{const o=pos.find(o=>o.q.id===S.di)||pos[0];return `<span class="pswt" id="pw" style="left:${o.x}%;top:${o.y}%">${pesawat}</span>`})();
    on('.pv',b=>{const o=pos.find(o=>o.q.id===b.dataset.i),w=$('#pw');if(w.dataset.t)return;w.dataset.t=1;const kiri=o.x<parseFloat(w.style.left);w.classList.toggle('kiri',kiri);w.style.left=o.x+'%';w.style.top=o.y+'%';sfx('terbang');S.di=o.q.id;save();nanti(()=>pindah(()=>prov(o.q.id)),750)})};
  if(!zoom||matchMedia('(prefers-reduced-motion:reduce)').matches){s.setAttribute('viewBox',tj.join(' '));return isi()}
  sfx('terbang');const g=GEN,t0=performance.now();(function f(t){if(g!==GEN)return;let u=Math.min(1,Math.max(0,(t-t0)/650));u=u<.5?2*u*u:1-2*(1-u)*(1-u);s.setAttribute('viewBox',aw.map((a,i)=>a+(tj[i]-a)*u).join(' '));if(u<1)requestAnimationFrame(f);else isi()})(t0)}

// ---------- halaman provinsi ----------
const latar=(j,isi='')=>`<div class="lt-${j} gb">${isi}</div>`;
function prov(id){const p=PV[id],n=nSt(id);mood(PULAU[p.p].lagu);kepala(p.n,()=>pindah(()=>pulau(p.p)));
  app.innerHTML=`<div class="page pr" style="--w:${PULAU[p.p].w}"><div class="papan"><div><h2>Selamat datang di ${p.n}!</h2><p>${p.k?`Pusat pemerintahannya di ${p.k}. `:'Kota besar di pesisir utara Pulau Jawa. '}Letaknya di wilayah ${PULAU[p.p].n}.</p></div></div>
  <div class="pos">${JN.map(j=>{const a=punya(id,j);return `<button class="kt ${a?'ada':''} ${a===2?'emas':''}" data-j="${j}">${latar(j,gbr(id,j))}<span class="kn">${a?p[j].n:JENIS[j].n}</span><small>${a?'Stiker sudah ditempel':JENIS[j].ic+' Ayo cari tahu'}</small></button>`}).join('')}</div>
  <button class="kuis ${n===4?'siap':''}" id="kz"><span class="ic">🛂</span><span><b>Kuis Paspor</b><small>${n<4?`Kumpulkan ${4-n} stiker lagi untuk mendapat cap paspor`:S.cap[id]?'Capmu sudah ada. Main lagi untuk menambah bintang':'Jawab 5 pertanyaan dan dapatkan cap paspor!'}</small></span><span class="stars s">${bint(S.cap[id]||0)}</span></button></div>`;
  on('.kt',b=>pindah(()=>kenalan(id,b.dataset.j)));on('#kz',()=>n<4?toast(`Kumpulkan ${4-n} stiker lagi dulu, ya!`):pindah(()=>kuis(id)))}
const teksBaca=(p,j)=>`${p[j].n}, dari ${p.n}. ${p[j].f.join(' ')}`;
function dengar(p,j){baca(teksBaca(p,j));catat('dengar');save()}
function kenalan(id,j){const p=PV[id],x=p[j],G0=JENIS[j];kepala(p.n,()=>pindah(()=>prov(id)));
  app.innerHTML=`<div class="kenal"><div class="kiri">${latar(j,gbr(id,j))}</div><div class="kanan"><span class="tag">${G0.ic} ${G0.n} ${p.n}</span><h2 class="bs">${x.n}</h2>${x.f.map(f=>`<p class="fk">${f}</p>`).join('')}<div class="row"><button class="btn w" id="dg">🔊 Bacakan</button><button class="btn" id="mn">${G0.main}!</button></div>${punya(id,j)?'<p class="soft">Stikernya sudah kamu punya. Kamu boleh main lagi.</p>':'<p class="soft">Selesaikan permainannya untuk mendapat stiker.</p>'}</div></div>`;
  on('#dg',()=>dengar(p,j));on('#mn',()=>pindah(()=>({rumah:susun,makanan:dapur,tari:menari,hewan:safari})[j](id)))}
function menangStiker(id,j){const p=PV[id],k=id+'-'+j,baru=!S.st[k];MUS.pelan=false;catat('main');if(baru){S.st[k]=1;stat().st++;catat('stiker');koin(5)}else koin(2);save();sfx('menang');confetti();
  const n=nSt(id),sisa=JN.filter(q=>!punya(id,q));
  modal(`<div class="stk pop">${latar(j,gbr(id,j))}</div><h2>${baru?'Stiker baru!':'Hebat, berhasil lagi!'}</h2><p><b>${p[j].n}</b> dari ${p.n}<br>🪙 +${baru?5:2} koin</p>${baru&&n===4?'<p>Semua stiker di sini lengkap. Kuis Paspor sudah terbuka!</p>':''}<div class="row mid"><button class="btn w" id="kb">Lihat ${p.n}</button>${n===4?`<button class="btn" id="lj">Kuis Paspor</button>`:`<button class="btn g" id="lj">${JENIS[sisa[0]].ic} ${JENIS[sisa[0]].n}</button>`}</div>`);
  on('#kb',()=>pindah(()=>prov(id)));on('#lj',()=>pindah(()=>n===4?kuis(id):kenalan(id,sisa[0])))}

// ---------- permainan 1: susun rumah ----------
const LANGIT=K(0,0,200,200,'#bfe3fb')+C(172,28,15,'#ffd23f')+P('M8 40Q8 28 20 28Q26 16 40 22Q54 18 56 32Q66 34 64 44H12Z','#fff')+P('M0 172Q50 158 100 168T200 164V200H0Z','#a8dc8a');
function susun(id){const p=PV[id],kol=3,brs=nCap()>=4?3:2,N=kol*brs,isi=LANGIT+RUMAH[id]();mood('main');kepala('Susun '+p.rumah.n,yakinKeluar(()=>pindah(()=>kenalan(id,'rumah'))));
  let a;do a=shuffle([...Array(N).keys()]);while(a.some((v,i)=>v===i));let pil=-1,sibuk=false;
  app.innerHTML=`<div class="main1"><div class="sisi"><h2>Potongan gambarnya tertukar!</h2><p>Ketuk dua potongan untuk menukar tempatnya.</p><div class="contoh">${svg(isi)}</div><p class="soft" id="hit"></p></div><div class="puz" id="pz" style="grid-template-columns:repeat(${kol},1fr);grid-template-rows:repeat(${brs},1fr)"></div></div>`;
  const w=200/kol,h=200/brs,ubin=v=>`<svg viewBox="${v%kol*w} ${Math.floor(v/kol)*h} ${w} ${h}" preserveAspectRatio="none">${isi}</svg>`;
  const gambar=()=>{$('#pz').innerHTML=a.map((v,i)=>`<button data-i="${i}" class="${v===i?'pas':''} ${i===pil?'sel':''}" aria-label="Potongan ${i+1}">${ubin(v)}</button>`).join('');const n=a.filter((v,i)=>v===i).length;$('#hit').textContent=`${n} dari ${N} potongan sudah pas`;
    document.querySelectorAll('#pz button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(sibuk||a[i]===i)return;if(pil<0){pil=i;sfx('tap');b.classList.add('sel');return}if(pil===i){pil=-1;b.classList.remove('sel');return}
      [a[i],a[pil]]=[a[pil],a[i]];const kena=a[i]===i||a[pil]===pil;pil=-1;sfx(kena?'ok':'tukar');gambar();if(a.every((v,i)=>v===i)){sibuk=true;$('#pz').classList.add('jadi');nanti(()=>menangStiker(id,'rumah'),900)}})};gambar()}

// ---------- permainan 2: dapur ----------
function dapur(id){const p=PV[id],x=p.makanan;mood('main');kepala('Dapur '+p.n,yakinKeluar(()=>pindah(()=>kenalan(id,'makanan'))));
  const L=shuffle([...x.b.map(t=>({t,ok:1})),...shuffle(SALAH).slice(0,4).map(t=>({t}))]);let n=0,aduk=0;
  const panci=`<svg viewBox="0 0 240 200" aria-hidden="true">${E(120,186,96,10,'#0002')}<g class="api">${P('M84 188Q76 168 90 158Q94 170 104 160Q104 176 98 188ZM136 188Q130 172 142 160Q148 170 156 158Q164 174 154 188Z','#ff9a2e')}</g>${K(4,84,30,14,'#3a3a44',7)}${K(206,84,30,14,'#3a3a44',7)}${P('M26 76H214V126Q210 166 166 168H74Q30 166 26 126Z','#e0533d')}${P('M214 76V126Q210 166 166 168H150Q188 156 190 76Z','#b93f2c')}${E(120,76,94,26,'#c9432f')}${E(120,77,82,20,'#f3c77a')}<g id="dlm"></g><g id="sdk" hidden>${G('M150 78L186 4','#a5702f',10)}${E(146,82,17,8,'#8a5a30')}</g></svg>`;
  app.innerHTML=`<div class="main1 dpr"><div class="sisi"><h2 id="jd">Masukkan 4 bahan ${x.n}</h2><p id="kt" class="soft">Ingat cerita yang tadi kamu baca.</p><button class="panci" id="pc" aria-label="Panci">${panci}</button></div><div class="bahan">${L.map((b,i)=>{const [e,...r]=b.t.split(' ');return `<button data-i="${i}"><i>${e}</i>${r.join(' ')}</button>`}).join('')}</div></div>`;
  document.querySelectorAll('.bahan button').forEach(b=>b.onclick=()=>{const o=L[b.dataset.i];if(n>=4||b.disabled)return;const nm=o.t.slice(o.t.indexOf(' ')+1);
    if(!o.ok){sfx('no');b.classList.add('shake','bad');b.disabled=true;$('#kt').textContent=`${nm} bukan bahan ${x.n}. Coba yang lain!`;return}
    n++;b.disabled=true;b.classList.add('ok');sfx('cemplung');$('#dlm').innerHTML+=`<text x="${64+n*28}" y="${84-(n%2)*8}" font-size="26" text-anchor="middle" class="cmp">${o.t.split(' ')[0]}</text>`;$('#pc').classList.remove('goy');void $('#pc').offsetWidth;$('#pc').classList.add('goy');$('#kt').textContent=`${nm} masuk! ${n<4?`Tinggal ${4-n} bahan lagi.`:''}`;
    if(n===4){$('#jd').textContent='Sekarang ketuk panci untuk mengaduk!';$('#kt').textContent='Aduk 6 kali';$('#sdk').removeAttribute('hidden');$('#pc').classList.add('nyala')}});
  $('#pc').onclick=()=>{if(n<4||aduk>=6)return;aduk++;sfx('aduk');$('#sdk').style.transform=`translateX(${aduk%2?-62:0}px)`;$('#kt').textContent=aduk<6?`Aduk ${6-aduk} kali lagi`:'Matang!';if(aduk===6)nanti(()=>menangStiker(id,'makanan'),600)}}

// ---------- permainan 3: ikuti gerakan ----------
const GERAK=[['kiri','⬅️','Kiri','#2673e0'],['lompat','⬆️','Lompat','#e8433a'],['jongkok','⬇️','Jongkok','#1f9d57'],['kanan','➡️','Kanan','#d98a12']];
function menari(id){const p=PV[id],pj=nCap()>=6?[3,4,5]:[2,3,4];mood(PULAU[p.p].lagu);MUS.pelan=true;kepala(p.tari.n,yakinKeluar(()=>pindah(()=>kenalan(id,'tari'))));
  let r=0,ur=[],ke=0,giliran=false;
  app.innerHTML=`<div class="main1 tr"><div class="pentas"><div class="lampu"></div><div class="pnr" id="pn">${gbr(id,'tari')}</div></div><div class="sisi"><h2 id="jd">Lihat gerakannya</h2><div class="titikb" id="tb"></div><div class="grk">${GERAK.map((g,i)=>`<button data-i="${i}" style="--w:${g[3]}"><i>${g[1]}</i>${g[2]}</button>`).join('')}</div><p class="soft" id="kt"></p></div></div>`;
  const gerak=i=>{const n=$('#pn');n.className='pnr';void n.offsetWidth;n.className='pnr '+GERAK[i][0];nadaTari(i);const b=document.querySelector(`.grk [data-i="${i}"]`);b.classList.add('nyala');nanti(()=>b.classList.remove('nyala'),380)};
  const titik=()=>$('#tb').innerHTML=ur.map((_,i)=>`<i class="${giliran&&i<ke?'on':''}"></i>`).join('');
  const contoh=()=>{giliran=false;ke=0;$('#jd').textContent='Lihat gerakannya';$('#kt').textContent=`Babak ${r+1} dari 3`;titik();ur.forEach((g,i)=>nanti(()=>gerak(g),700+i*750));nanti(()=>{giliran=true;$('#jd').textContent='Giliranmu! Tirukan';},700+ur.length*750)};
  const babak=()=>{ur=[];for(let i=0;i<pj[r];i++){let g;do g=ri(0,3);while(i>1&&g===ur[i-1]&&g===ur[i-2]);ur.push(g)}contoh()};
  document.querySelectorAll('.grk button').forEach(b=>b.onclick=()=>{if(!giliran)return;const i=+b.dataset.i;if(i!==ur[ke]){giliran=false;sfx('no');$('#jd').textContent='Hampir! Lihat sekali lagi, ya';nanti(contoh,1000);return}
    gerak(i);ke++;titik();if(ke===ur.length){giliran=false;r++;$('#jd').textContent=pick(['Kompak sekali!','Gerakanmu bagus!','Luar biasa!']);nanti(()=>sfx('ok'),300);nanti(()=>r<3?babak():menangStiker(id,'tari'),1100)}});
  babak()}

// ---------- permainan 4: potret hewan ----------
const semak=`<svg viewBox="0 0 200 90" aria-hidden="true">${P('M4 90Q0 56 30 54Q34 22 70 30Q92 6 122 26Q156 14 166 50Q200 54 196 90Z','#3f9b45')}${P('M4 90Q4 70 30 70Q48 50 74 62Q100 44 128 60Q158 48 170 68Q196 72 196 90Z','#54b35a')}${C(60,74,4,'#ff8fb0')}${C(118,72,4,'#ffd23f')}${C(158,80,4,'#fff')}</svg>`;
function safari(id){const p=PV[id];mood('main');kepala('Potret '+p.hewan.n,yakinKeluar(()=>pindah(()=>kenalan(id,'hewan'))));
  const lain=shuffle(PROV.filter(q=>q.id!==id)).slice(0,5);let n=0,isi=Array(6).fill(null),dulu=0;
  app.innerHTML=`<div class="saf"><div class="cari"><span class="kc">${gbr(id,'hewan')}</span><div><b>Potret ${p.hewan.n} 5 kali!</b><div class="titikb" id="tb"></div></div></div><div class="smk">${ulang(6,i=>`<button data-i="${i}" aria-label="Semak ${i+1}"><span class="hw"></span><span class="sm">${semak}</span></button>`)}</div><div class="kilat" id="kl"></div></div>`;
  const titik=()=>$('#tb').innerHTML=ulang(5,i=>`<i class="${i<n?'on':''}">${i<n?'📷':''}</i>`);titik();
  const el=i=>document.querySelector(`.smk [data-i="${i}"]`);
  const muncul=()=>{if(n>=5)return;const ks=isi.map((v,i)=>v?-1:i).filter(i=>i>=0);if(ks.length>2){const i=pick(ks),tar=dulu>=2||Math.random()<.55;dulu=tar?0:dulu+1;const q=tar?id:pick(lain).id,tanda={q};isi[i]=tanda;const b=el(i);b.querySelector('.hw').innerHTML=gbr(q,'hewan');b.classList.add('naik');sfx('buka');
      nanti(()=>{if(isi[i]===tanda){b.classList.remove('naik');nanti(()=>{if(isi[i]===tanda)isi[i]=null},300)}},2300)}
    nanti(muncul,ri(950,1500))};
  document.querySelectorAll('.smk button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,o=isi[i];if(!o||o.kena||!b.classList.contains('naik')||n>=5)return;o.kena=true;sfx('jepret');const k=$('#kl');k.classList.remove('on');void k.offsetWidth;k.classList.add('on');
    if(o.q===id){n++;titik();b.classList.add('dapat')}else toast(`Itu ${PV[o.q].hewan.n} dari ${PV[o.q].n}. Cari ${p.hewan.n}, ya!`);
    nanti(()=>{b.classList.remove('naik','dapat');nanti(()=>{if(isi[i]===o)isi[i]=null},300);if(n>=5)nanti(()=>menangStiker(id,'hewan'),350)},650)});
  nanti(muncul,600)}

// ---------- kuis paspor ----------
function soalGambar(p){const j=pick(JN),l=shuffle(PROV.filter(q=>q.p!==p.p&&!juga(q.id,j).includes(p.p))).slice(0,3);return {j,t:`${{rumah:'Rumah adat',makanan:'Makanan',tari:'Tarian',hewan:'Hewan'}[j]} mana yang khas ${p.n}?`,img:1,op:[p,...l].map(q=>({h:latar(j,gbr(q.id,j))+`<span>${q[j].n}</span>`})),b:`Yang khas ${p.n} adalah ${p[j].n}.`}}
function kuis(id){const p=PV[id];mood('main');kepala('Kuis Paspor '+p.n,yakinKeluar(()=>pindah(()=>prov(id))));
  const Q=shuffle(JN).slice(0,3).map(j=>({j,t:p[j].q[0],g:gbr(id,j),op:p[j].q.slice(1).map(h=>({h})),b:p[j].f.find(f=>f.toLowerCase().includes(p[j].q[1].toLowerCase()))||p[j].f.join(' ')}));
  Q.push({j:'peta',t:`Provinsi ${p.n} terletak di mana?`,g:svg(P('M100 188Q40 120 40 78A60 60 0 0 1 160 78Q160 120 100 188Z','#e8433a')+C(100,78,24,'#fff')),op:[p.p,...shuffle(Object.keys(PULAU).filter(k=>k!==p.p)).slice(0,3)].map(k=>({h:PULAU[k].n})),b:`${p.n} ada di wilayah ${PULAU[p.p].n}.`},soalGambar(p));
  let i=0,ok=0;const jln=()=>{const q=Q[i];let coba=0;app.innerHTML=`<div class="qz"><div class="titikb">${Q.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div><div class="qk ${q.img?'gg':''}">${q.img?'':`<div class="qg">${q.j==='peta'?`<div class="gb lt-hewan">${q.g}</div>`:latar(q.j,q.g)}</div>`}<div class="qi"><h2>${q.t}</h2><div class="${q.img?'opg':'opt'}">${shuffle(q.op.map((o,k)=>`<button data-k="${k}">${o.h}</button>`)).join('')}</div><p class="bantu" id="bt" hidden></p></div></div></div>`;
      let beres=false;document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(beres||b.disabled)return;if(b.dataset.k==='0'){beres=true;b.classList.add('ok');sfx('ok');if(!coba)ok++;nilai(q.j,!coba);nanti(()=>{i++;i<Q.length?jln():selesai()},950)}
        else{coba++;b.classList.add('bad','shake');b.disabled=true;sfx('no');const t=$('#bt');t.hidden=false;t.textContent='💡 '+q.b}})};
  const selesai=()=>{const b=ok===5?3:ok>=3?2:1,lama=S.cap[id]||0,g0=gelar()[1];S.cap[id]=Math.max(lama,b);const u=10+b*5;koin(u);catat('cap');save();sfx('cap');confetti();const g1=gelar();nanti(()=>sfx('menang'),300);
    modal(`<div class="capb">${capSvg(p)}</div><h2>${lama?'Kuis selesai!':`Paspormu dicap di ${p.n}!`}</h2><div class="stars">${bint(b)}</div><p>${ok} dari 5 benar pada percobaan pertama<br>🪙 +${u} koin</p>${g1[1]!==g0?`<p class="naikg">Gelar barumu: ${g1[2]} <b>${g1[1]}</b></p>`:''}<div class="row mid"><button class="btn w" id="ps2">Lihat paspor</button><button class="btn" id="lj">Terbang lagi ✈️</button></div>`);
    on('#ps2',()=>pindah(paspor));on('#lj',()=>pindah(()=>isiPulau(p.p).every(q=>S.cap[q.id])?beranda():pulau(p.p)))};jln()}
const capSvg=p=>{const w=shade(PULAU[p.p].w,-.12),n=p.n.toUpperCase(),u=n.length>16?11.5:n.length>12?14:17;return `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${w}"><circle cx="100" cy="100" r="92" stroke-width="5"/><circle cx="100" cy="100" r="83" stroke-width="2" stroke-dasharray="4 4"/></g><g transform="translate(48 22) scale(.52)">${RUMAH[p.id]()}</g><rect x="8" y="128" width="184" height="30" fill="${w}"/><text x="100" y="${143+u*.36}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${u}" fill="#fff">${n}</text><text x="100" y="178" text-anchor="middle" font-size="16" fill="${w}">★ ★ ★</text></svg>`};

// ---------- kartu kembar ----------
function kembar(){mood('main');kepala('Kartu Kembar',()=>pindah(beranda));const kn=shuffle(kenal()),pakai=[];for(const x of [...kn,...shuffle(semuaBenda())])if(pakai.length<6&&!pakai.some(y=>y.id===x.id))pakai.push(x);
  const D=shuffle(pakai.flatMap((x,i)=>[{i,x,g:1},{i,x}]));let buka=[],dpt=0,lk=0,sibuk=false;
  app.innerHTML=`<div class="kem"><p>Pasangkan gambar dengan <b>provinsi asalnya</b>. <span class="soft" id="lk">0 langkah</span></p><div class="krt">${D.map((c,i)=>`<button data-i="${i}" aria-label="Kartu ${i+1}"><span class="dl"><span class="bk">${pesawat}</span><span class="dp">${c.g?latar(c.x.j,gbr(c.x.id,c.x.j))+`<b>${c.x.n}</b>`:`<em>📍</em><b class="pvn">${c.x.p.n}</b>`}</span></span></button>`).join('')}</div></div>`;
  document.querySelectorAll('.krt button').forEach(b=>b.onclick=()=>{const c=D[b.dataset.i];if(sibuk||b.classList.contains('bk1'))return;b.classList.add('bk1');sfx('buka');buka.push([b,c]);if(buka.length<2)return;lk++;$('#lk').textContent=lk+' langkah';const [[b1,c1],[b2,c2]]=buka;buka=[];
    if(c1.i===c2.i){dpt++;b1.classList.add('cck');b2.classList.add('cck');nanti(()=>sfx('ok'),250);toast(`${c1.x.n} berasal dari ${c1.x.p.n}!`);if(dpt===6)nanti(()=>{const u=lk<=10?15:lk<=16?12:8;koin(u);catat('kartu');save();sfx('menang');confetti();modal(`<div style="font-size:90px;line-height:1.1">🃏</div><h2>Semua pasangan ketemu!</h2><p>Selesai dalam ${lk} langkah<br>🪙 +${u} koin</p><div class="row mid"><button class="btn w" id="x">Ke peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(beranda));on('#lg',()=>pindah(kembar))},900)}
    else{sibuk=true;nanti(()=>{b1.classList.remove('bk1');b2.classList.remove('bk1');sibuk=false},1200)}})}

// ---------- tebak asal ----------
function asal(){mood('main');kepala('Tebak Asal',yakinKeluar(()=>pindah(beranda)));const kn=shuffle(kenal()),L=[];for(const x of [...kn,...shuffle(semuaBenda())])if(L.length<8&&juga(x.id,x.j).length<3&&!L.some(y=>y.id===x.id))L.push(x);let i=0,ok=0;
  app.innerHTML=`<div class="asl"><div class="so" id="so"></div><div class="laut" id="lt"></div></div>`;const lt=$('#lt'),v=bingkai('semua',lt.clientWidth,lt.clientHeight,.015);lt.innerHTML=petaSvg(v)+label(v,k=>PULAU[k].s||PULAU[k].n);
  let coba=0,beres=false;const tampil=()=>{const x=L[i];coba=0;beres=false;$('#so').innerHTML=`<div class="qg">${latar(x.j,gbr(x.id,x.j))}</div><div><div class="titikb">${L.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div><h2>${x.n} berasal dari mana?</h2><p id="kt" class="soft">Ketuk wilayahnya di peta.</p></div>`;document.querySelectorAll('.lb').forEach(b=>{b.disabled=false;b.classList.remove('bad','ok')})};
  const jawab=k=>{const x=L[i],b=document.querySelector(`.lb[data-p="${k}"]`);if(beres||b.disabled)return;if(k===x.p.p||juga(x.id,x.j).includes(k)){beres=true;b.classList.add('ok');sfx('ok');if(!coba)ok++;nilai(x.j,!coba);$('#kt').textContent=k===x.p.p?`Betul! ${x.n} dari ${x.p.n}.`:`Betul, di sana juga ada! Di aplikasi ini ${x.n} mewakili ${x.p.n}.`;nanti(()=>{i++;if(i<8)return tampil();const u=ok*2+2;koin(u);catat('asal');save();sfx('menang');confetti();modal(`<div style="font-size:90px;line-height:1.1">🧭</div><h2>${ok>=7?'Kamu hafal Nusantara!':ok>=4?'Bagus, penjelajah!':'Perjalanan yang seru!'}</h2><p>${ok} dari 8 tepat pada tebakan pertama<br>🪙 +${u} koin</p><div class="row mid"><button class="btn w" id="x">Ke peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(beranda));on('#lg',()=>pindah(asal))},1700)}
    else{coba++;b.disabled=true;b.classList.add('bad');sfx('no');$('#kt').textContent=coba>1?`Petunjuk: asalnya provinsi ${x.p.n}.`:`Bukan ${PULAU[k].n}. Coba lagi!`}};
  on('.lb',b=>jawab(b.dataset.p));lt.querySelectorAll('.pl').forEach(g=>g.onclick=()=>jawab(g.dataset.p));tampil()}

// ---------- album dan pusaka ----------
function album(tab){mood('peta');kepala('Album Stiker',()=>pindah(beranda));const T=[...Object.keys(PULAU),'pusaka'];
  const isi=tab==='pusaka'?`<p class="soft">Semua pusaka ini tercatat di daftar Warisan Budaya Takbenda UNESCO, badan dunia untuk pendidikan dan budaya.</p><div class="row" style="margin:12px 0"><button class="btn y" id="pt">${S.pus.length>=PUSAKA.length?'Semua pusaka lengkap!':'🎁 Buka peti pusaka 🪙 40'}</button></div><div class="alb">${PUSAKA.map(x=>S.pus.includes(x.id)?`<button data-u="${x.id}" class="on"><div class="gb lt-pus">${svg(PUS[x.id]())}</div>${x.n}</button>`:`<div class="no"><div class="gb">${svg(PUS[x.id]())}</div>Belum ada</div>`).join('')}</div>`
    :isiPulau(tab).map(p=>`<h3>${p.n} <small class="soft">${nSt(p.id)} dari 4</small></h3><div class="alb e4">${JN.map(j=>{const a=punya(p.id,j);return a?`<button data-s="${p.id}|${j}" class="${a===2?'emas':''}">${latar(j,gbr(p.id,j))}${p[j].n}</button>`:`<button data-c="${p.id}" class="no"><div class="gb">${gbr(p.id,j)}</div>${JENIS[j].n}</button>`}).join('')}</div>`).join('');
  app.innerHTML=`<div class="page"><p class="ttl"><b>${nStik()}</b> dari ${PROV.length*4} stiker dan <b>${S.pus.length}</b> dari ${PUSAKA.length} pusaka dunia</p><div class="tabs">${T.map(k=>`<button data-t="${k}" class="${k===tab?'on':''}">${k==='pusaka'?'🏺 Pusaka dunia':PULAU[k].s||PULAU[k].n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-t]',b=>pindah(()=>album(b.dataset.t)));on('[data-c]',b=>pindah(()=>prov(b.dataset.c)));on('[data-s]',b=>{const [id,j]=b.dataset.s.split('|');lihat(id,j,tab)});on('[data-u]',b=>lihatPus(b.dataset.u));
  on('#pt',()=>{if(S.pus.length>=PUSAKA.length)return toast('Hebat! Kamu sudah punya semua pusaka.');if(S.koin<40)return toast(`Kumpulkan ${40-S.koin} koin lagi untuk membuka peti.`);koin(-40);peti(()=>pindah(()=>album('pusaka')))})}
function lihat(id,j,tab){const p=PV[id],e=punya(id,j)===2;modal(`<div class="stk ${e?'emas':''}">${latar(j,gbr(id,j))}</div><h2>${p[j].n}</h2><p class="soft">${JENIS[j].n} dari ${p.n}</p><p>${p[j].f.join(' ')}</p><div class="row mid"><button class="btn w s" id="dg">🔊 Bacakan</button>${e?'':'<button class="btn y s" id="em">✨ Lapisi emas 🪙 25</button>'}<button class="btn g s" id="x">Tutup</button></div>`);
  on('#x',()=>{diam();tutup()});on('#dg',()=>dengar(p,j));on('#em',()=>{if(S.koin<25)return toast(`Kumpulkan ${25-S.koin} koin lagi.`);koin(-25);S.st[id+'-'+j]=2;save();sfx('peti');confetti();album(tab);lihat(id,j,tab)})}
function lihatPus(u){const x=PUSAKA.find(q=>q.id===u);modal(`<div class="stk"><div class="gb lt-pus">${svg(PUS[u]())}</div></div><h2>${x.n}</h2><p>${x.f}</p><p class="soft">Diakui UNESCO sejak ${x.t}</p><div class="row mid"><button class="btn w s" id="dg">🔊 Bacakan</button><button class="btn g s" id="x">Tutup</button></div>`);on('#x',()=>{diam();tutup()});on('#dg',()=>{baca(`${x.n}. ${x.f} Diakui UNESCO sejak tahun ${x.t}.`);catat('dengar');save()})}
const PETI=(b)=>`<svg viewBox="0 -30 200 200" aria-hidden="true"><path d="M22 78H178V158C178 164 174 168 168 168H32C26 168 22 164 22 158Z" fill="#a8602c"/><path d="M100 78H178V158C178 164 174 168 168 168H100Z" fill="#8c4c20"/><g ${b?'transform="translate(0 -30) rotate(-9 22 78)"':''}><path d="M16 80V54C16 22 50 12 100 12C150 12 184 22 184 54V80Z" fill="#c77a3a"/><path d="M100 12C150 12 184 22 184 54V80H100Z" fill="#a8602c"/><path d="M40 20L52 16V80H40ZM148 16L160 20V80H148Z" fill="#ffd23f"/></g><path d="M40 82H52V168H40ZM148 82H160V168H148Z" fill="#ffd23f"/><rect x="84" y="70" width="32" height="38" rx="7" fill="#ffd23f"/><circle cx="100" cy="86" r="6" fill="#7a4a10"/><path d="M97 88H103V99H97Z" fill="#7a4a10"/></svg>`;
function peti(sesudah){const sisa=PUSAKA.filter(x=>!S.pus.includes(x.id));if(!sisa.length){koin(30);save();toast('Pusakamu sudah lengkap! Kamu mendapat 30 koin.');return sesudah()}
  const x=pick(sisa);S.pus.push(x.id);save();modal(`<h2>Ketuk petinya!</h2><button id="bp" class="stk" aria-label="Buka peti">${PETI(false)}</button>`);
  $('#bp').onclick=()=>{sfx('peti');$('#bp').disabled=true;$('#bp').innerHTML=PETI(true);nanti(()=>{confetti();modal(`<div class="stk pop"><div class="gb lt-pus">${svg(PUS[x.id]())}</div></div><h2>${x.n}</h2><p>${x.f}</p><p class="soft">Diakui UNESCO sejak ${x.t}</p><div class="row mid"><button class="btn g" id="x">Simpan di album</button></div>`);on('#x',()=>{tutup();sesudah()})},600)}}

// ---------- misi, paspor, orang tua ----------
function halMisi(){mood('peta');const h=misi(),semua=h.ids.every(id=>h.ok[id]);kepala('Misi Harian',()=>pindah(beranda));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu peti pusaka gratis.</p><div class="misi">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 🪙 10</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:20px 0"><button class="btn" id="pt" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Peti hari ini sudah dibuka':'🎁 Buka peti misi'}</button></div><p class="soft mid" style="text-align:center">${S.hm?`Kamu sudah menuntaskan misi di ${S.hm} hari. `:''}Misi baru datang setiap hari. Stiker dan capmu tidak pernah hilang.</p></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;koin(10);sfx('koin');save();halMisi()});on('#pt',()=>{h.peti=true;S.hm++;save();peti(halMisi)})}
function paspor(){mood('peta');kepala('Paspor',()=>pindah(beranda));const g=gelar(),bk=GELAR.find(x=>x[0]>nCap());
  app.innerHTML=`<div class="page psp"><div class="idn"><span class="ft">${g[2]}</span><div><small>NAMA PENJELAJAH</small><h2>${aman(S.nama||'Penjelajah')}</h2><p><b>${g[1]}</b> · ${nCap()} dari ${PROV.length} cap</p>${bk?`<p class="soft">${bk[0]-nCap()} cap lagi untuk menjadi ${bk[1]}</p>`:'<p class="soft">Kamu sudah sampai di gelar tertinggi!</p>'}</div><button class="btn w s" id="gn">Ganti nama</button></div>
  <div class="caps">${PROV.map(p=>S.cap[p.id]?`<button data-i="${p.id}" style="--r:${(p.n.length*7)%17-8}deg">${capSvg(p)}<span class="stars s">${bint(S.cap[p.id])}</span></button>`:`<button data-i="${p.id}" class="ks"><span>${p.n}</span></button>`).join('')}</div></div>`;
  on('.caps button',b=>pindah(()=>prov(b.dataset.i)));on('#gn',()=>tanyaNama(()=>paspor()))}
function tanyaNama(f,awal){modal(`<div class="pswm">${pesawat}</div><h2>${awal?'Ayo keliling Indonesia!':'Siapa namamu?'}</h2>${awal?'<p>Terbang ke 20 provinsi, main di setiap tempat, lalu kumpulkan stiker dan cap paspor.</p><p><b>Siapa nama penjelajahnya?</b></p>':''}<input id="nm" class="inp" maxlength="16" autocomplete="off" placeholder="Tulis nama panggilan" value="${aman(S.nama)}"><div class="row mid"><button class="btn" id="go">${awal?'Berangkat!':'Simpan'}</button></div>`);
  const ok=()=>{S.nama=$('#nm').value.trim();S.baru=false;save();tutup();f()};on('#go',ok);$('#nm').onkeydown=e=>{if(e.key==='Enter')ok()}}
const SUMBER=['UNESCO, daftar Warisan Budaya Takbenda','Kementerian Pariwisata (indonesia.travel)','Jalur Rempah Kemendikbud','ANTARA dan detikcom','Good News From Indonesia','Ensiklopedia Wikipedia','Natural Earth untuk bentuk peta'];
function ortu(){mood('peta');kepala('Halaman Orang Tua',()=>pindah(beranda));const h=stat(),t=Object.values(S.hist).reduce((s,x)=>({ok:s.ok+x.ok,no:s.no+x.no}),{ok:0,no:0}),pr=(a,b)=>a+b?Math.round(100*a/(a+b))+'%':'–',NM={...Object.fromEntries(JN.map(j=>[j,JENIS[j].n])),peta:'Letak provinsi'};
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${nStik()}/${PROV.length*4}</b>stiker terkumpul</div><div><b>${nCap()}/${PROV.length}</b>cap paspor</div><div><b>${h.ok+h.no}</b>pertanyaan hari ini</div><div><b>${pr(t.ok,t.no)}</b>benar di percobaan pertama</div></div>
  <h3>Hasil per topik</h3><div class="misi">${Object.keys(NM).map(j=>{const v=S.tkj[j];return `<div><div class="tx">${NM[j]}<div class="bar"><i style="width:${v?100*v[0]/(v[0]+v[1]):0}%"></i></div></div><b>${v?pr(...v):'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Hari bermain terakhir</h3><div class="misi">${Object.entries(S.hist).filter(([,x])=>x.ok+x.no+x.st).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.st} stiker baru, ${x.ok+x.no} pertanyaan</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Kaitan dengan pelajaran</h3><p>IPAS Bab 7 dan 8 (tradisi daerah dan bentang alam), Pendidikan Pancasila Bab 3 (keberagaman suku dan budaya), serta Seni Rupa Bab 8 (bentuk bangunan).</p>
  <h3>Tentang isinya</h3><p>Aplikasi ini memuat 20 dari 38 provinsi. Satu provinsi bisa punya banyak suku, rumah adat, dan tarian, dan satu budaya bisa ditemukan di beberapa daerah. Di sini dipilih satu contoh untuk tiap jenis. Gambar dibuat sederhana, jadi tidak semua detail busana dan bangunan tampak.</p><p class="soft">Sumber: ${SUMBER.join(', ')}.</p>
  <h3>Pengaturan</h3><div class="row"><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#rs',()=>{modal(`<h2>Hapus semua kemajuan?</h2><p>Koin, stiker, cap paspor, dan catatan belajar di aplikasi ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,uk=innerWidth+'x'+tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const u=innerWidth+'x'+tegak();if(u===uk)return;uk=u;if($('#lt')&&!app.querySelector('.asl')&&$('#modal').hidden)layar()},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
pindah(beranda);if(S.baru)tanyaNama(beranda,true);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
