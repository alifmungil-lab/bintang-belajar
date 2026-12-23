const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-cerita-v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pick=a=>a[Math.floor(Math.random()*a.length)],acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={gir:0,st:[],buku:[],nama:'',har:null,cap:0,per:{},bk:{ronde:0,ok:0,no:0},hist:{},kata:0,lc:[],mode:'bantu',no:1};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){toast('Penyimpanan penuh. Minta orang tua menghapus draf lama, ya.')}}
let GEN=0,layar=()=>{};
function pindah(f){GEN++;diam();tutup();document.activeElement?.blur?.();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
function confetti(){for(let i=0;i<24;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(['📄','⭐','✨','🎉','📖','✏️']);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});

// ---------- kemajuan ----------
const jadi=()=>S.buku.filter(b=>b.jadi),draf=()=>S.buku.filter(b=>!b.jadi);
const buka=x=>!x.buka||jadi().length>=x.buka;
const stat=()=>S.hist[hari()]=S.hist[hari()]||{kata:0,buku:0,bengkel:0};
const pangkat=()=>PANGKAT.filter(p=>jadi().length>=p[0]).pop()[1];
function ringkas(){const j=jadi(),u=f=>new Set(j.map(f)).size;return {buku:j.length,kata:S.kata,tempat:u(b=>b.tp),tokoh:u(b=>b.tk),dialog:j.some(b=>b.hal.some(p=>/["“][^"”]{2,}["”]/.test(p.t))),rapi:Object.values(S.per).reduce((a,x)=>a+x,0),bengkel:S.bk.ronde,panjang:Math.max(0,...j.map(b=>b.hal.length)),cap:S.cap}}
function cekLencana(){const r=ringkas(),b=[];LENCANA.forEach((l,i)=>{if(!S.lc.includes(i)&&l[3](r)){S.lc.push(i);b.push(l)}});return b}
function misi(){const d=hari();if(!S.har||S.har.d!==d){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;
    const lain=['hias','sifat','sambung'];if(jadi().length)lain.push('baca');S.har={d,ids:[['halaman','kata'][n%2],'bengkel',lain[(n>>3)%lain.length]],p:{},ok:{},kapsul:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n){sfx('ok');toast('Misi selesai! '+m.t)}}
const siapAmbil=()=>{const h=misi(),n=h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length;return n+(h.ids.every(id=>h.ok[id])&&!h.kapsul?1:0)};

// ---------- cerita ----------
const ganti=(s,b)=>s.replace(/\{n\}/g,b.nm).replace(/\{m\}/g,b.nt||'').replace(/\{t\}/g,TEMPAT[b.tp].f);
const bagian=p=>p.tpl.split(/(\[[^\]]+\])/).filter(x=>x!=='');
function rakit(p,b){if(!p.tpl)return '';let i=0;return ganti(bagian(p).map(x=>{if(x[0]!=='[')return x;const v=p.v[i++],o=x.slice(1,-1).split('|');return v==null?'…':typeof v==='number'?o[v]:v}).join(''),b)}
const teks=(p,b)=>[rakit(p,b),p.t.trim()].filter(Boolean).join(' ');
const lubang=p=>p.tpl?(p.tpl.match(/\[/g)||[]).length:0;
const lengkap=p=>p.tpl?p.v.length>=lubang(p)&&[...Array(lubang(p))].every((_,i)=>p.v[i]!=null):kataDi(p.t).length>=3;
function latar(b,k){const M=MASALAH[b.ms],it=[];if(b.tm)it.push({k:'tokoh',id:b.tm,ex:k==='masalah'?(M.ex==='marah'?'marah':'kaget'):k==='usaha'?'semangat':'senang',x:520,y:474,s:.94,f:1});
  it.push({k:'tokoh',id:b.tk,ex:k==='masalah'?M.ex:BAGIAN[k].ex,x:b.tm?270:330,y:486,s:1.06});
  if(k==='masalah'&&b.ms==='badai')it.push({k:'stiker',e:'⛈️',x:400,y:130,s:1.3});else if(k==='masalah'&&b.ms!=='tidur')it.push({k:'stiker',e:M.ic,x:b.tm?400:520,y:500,s:.95});
  if(k==='akhir')it.push({k:'stiker',e:'⭐',x:400,y:130,s:.9});
  return {t:b.tp,s:(k==='masalah'||k==='usaha')&&M.su||'siang',it}}
const halBaru=(b,k)=>({b:k,t:'',v:[],tpl:b.mode==='bantu'?{awal:AWAL+(b.tm?AWALT:''),masalah:MASALAH[b.ms].m,usaha:MASALAH[b.ms].u,akhir:MASALAH[b.ms].a,seru:SERU}[k]:null,h:latar(b,k),abai:[]});
const cari=id=>S.buku.find(b=>b.id===id);
function ukur(p,b){const w=kataDi(p.t),n=w.length;if(n>(p.hit||0)){const d=n-(p.hit||0);p.hit=n;S.kata+=d;stat().kata+=d;catat('kata',d)}
  if(!p.hal&&lengkap(p)&&kataDi(teks(p,b)).length>=8){p.hal=1;catat('halaman')}
  for(const [k,set] of [['sifat',SIFAT],['sambung',SAMBUNG]]){const l=p[k]=p[k]||[];for(const x of w.slice(0,-1).concat(/[\s.,!?]$/.test(p.t)?w.slice(-1):[]))if(set.has(x)&&!l.includes(x)){l.push(x);catat(k)}}}

// ---------- kepala ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${esc(judul)}</h1><span class="pill gr" aria-label="Gir"><i>${gir('#f0a818',8)}</i><span id="kn">${S.gir}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function dapat(n){S.gir+=n;const k=$('#kn');if(k)k.textContent=S.gir}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn m" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- pabrik (halaman utama) ----------
const bisa=o=>Object.keys(o).filter(k=>buka(o[k]));
const PILIH={tk:pick(bisa(TOKOH)),tm:null,tp:pick(bisa(TEMPAT)),ms:pick(Object.keys(MASALAH))};PILIH.tm=pick(bisa(TOKOH).filter(k=>k!==PILIH.tk));
const isiJendela=(k,v)=>k==='tp'?adegan({t:v,s:'siang',it:[]}):k==='ms'?`<span class="emo">${MASALAH[v].ic}</span>`:v?tokohSvg(v):'<span class="emo kos">＋</span>';
const namaPilih=(k,v)=>k==='tp'?TEMPAT[v].n:k==='ms'?MASALAH[v].n:v?TOKOH[v].n:'Tanpa teman';
const JDL={tk:'Tokoh',tm:'Teman',tp:'Tempat',ms:'Masalah'};
const jendela=k=>`<button class="jnd" data-k="${k}"><b>${JDL[k]}</b><span class="kaca k-${k}">${isiJendela(k,PILIH[k])}</span><small>${namaPilih(k,PILIH[k])}</small></button>`;
const BATA=`<svg class="bata" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="#f0835c"/>${[...Array(34)].map((_,i)=>`<rect x="${(i*317)%1180}" y="${((i*7)%16)*50+6}" width="86" height="38" rx="6" fill="${i%3?'#e8744d':'#f6976f'}"/>`).join('')}<path d="M0 690H1200V800H0Z" fill="#7a1745"/><path d="M70 0V150Q70 190 110 190H240M1130 0V210Q1130 250 1090 250H980" stroke="#7fd8be" stroke-width="34" fill="none"/><path d="M53 70H87M1113 110H1147" stroke="#4fb498" stroke-width="16"/></svg>`;
function sampul(b,{cls=''}={}){const p=b.hal[0].h;return `<div class="smp ${cls}" style="--c:${WARNA[b.warna||0]};--d:${shade(WARNA[b.warna||0],-.25)}"><span class="jdl">${esc(b.judul||'Belum berjudul')}</span><span class="gbr">${adegan(p)}</span><span class="pnl">${b.penulis?'Karya '+esc(b.penulis):''}</span></div>`}
const WARNA=['#e0457b','#2f86e0','#1f9f8c','#7a4fc9','#e06a1f','#3d3560'];
function pabrik(){mood('pabrik');kepala('Pabrik Cerita');const amb=siapAmbil(),bl=[...draf().slice(-3).reverse(),...jadi().sort((a,b)=>b.jadi-a.jadi)].slice(0,7);
  app.innerHTML=`<div class="pbr">${BATA}<div class="gr1">${gir('#ffcf3f',12)}</div><div class="gr2">${gir('#7fd8be',10)}</div><div class="gr3">${gir('#ffcf3f',10)}</div>
   <div class="mesin"><h2>Rakit ceritamu di sini!</h2><div class="jnds">${Object.keys(JDL).map(jendela).join('')}</div>
   <div class="row mid"><button class="btn y" id="kj">🎲 Kejutkan aku!</button><button class="btn big" id="ml">✏️ Mulai menulis</button></div></div>
   <div class="ban"><div class="bks">${bl.length?bl.map(b=>`<button data-b="${b.id}" aria-label="${esc(b.judul||'Draf cerita '+b.nm)}">${sampul(b,{cls:'kc'})}${b.jadi?'':'<em>Lanjut tulis</em>'}</button>`).join(''):'<p>Buku pertamamu akan keluar dari sini.</p>'}</div><div class="sbk"></div></div></div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="rk"><i>📚</i>Rak buku</button><button id="bg"><i>🔧</i>Bengkel Kalimat</button><button id="kl"><i>🎁</i>Koleksi${S.gir>=20&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="ot"><i>👪</i>Orang tua</button></nav>`;
  on('.jnd',b=>pilih(b.dataset.k));on('#kj',kejut);on('#ml',siapkan);on('[data-b]',b=>{const x=cari(+b.dataset.b);x.jadi?pindah(()=>baca(x)):pindah(()=>editor(x,mulaiDari(x)))});
  on('#ms',()=>pindah(halMisi));on('#rk',()=>pindah(rak));on('#bg',()=>pindah(bengkel));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#ot',()=>pindah(ortu))}
const mulaiDari=b=>{const i=b.hal.findIndex(p=>!lengkap(p));return i<0?b.hal.length-1:i};
function setJendela(k,v){PILIH[k]=v;const e=$(`.jnd[data-k="${k}"]`);if(!e)return;e.querySelector('.kaca').innerHTML=isiJendela(k,v);e.querySelector('small').textContent=namaPilih(k,v)}
let putar=false;
function kejut(){if(putar)return;putar=true;sfx('tuas');const g=GEN,ks=['tk','tm','tp','ms'],src={tk:()=>pick(bisa(TOKOH)),tm:()=>pick(bisa(TOKOH).filter(x=>x!==PILIH.tk)),tp:()=>pick(bisa(TEMPAT)),ms:()=>pick(Object.keys(MASALAH))};let n=0;$('.pbr').classList.add('gas');
  const iv=setInterval(()=>{if(g!==GEN){clearInterval(iv);putar=false;return}n++;ks.forEach((k,i)=>{if(n<=5+i*3){setJendela(k,src[k]());if(n===5+i*3){sfx('klik');const e=$(`.jnd[data-k="${k}"]`);e.animate?.([{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{duration:260})}}});sfx('putar');if(n>=14){clearInterval(iv);putar=false;$('.pbr').classList.remove('gas')}},110)}
function pilih(k){if(putar)return;const src=k==='tp'?TEMPAT:k==='ms'?MASALAH:TOKOH,ids=Object.keys(src).filter(x=>!(k==='tm'&&x===PILIH.tk));
  modal(`<h2>${{tk:'Siapa tokoh utamanya?',tm:'Siapa yang menemaninya?',tp:'Di mana ceritanya terjadi?',ms:'Apa masalahnya?'}[k]}</h2><div class="plh p-${k}">${k==='tm'?`<button data-v="" class="${PILIH.tm?'':'on'}"><span class="emo kos">🚶</span>Tanpa teman</button>`:''}${ids.map(x=>buka(src[x])?`<button data-v="${x}" class="${PILIH[k]===x?'on':''}">${isiJendela(k,x)}${src[x].n}</button>`:`<button class="kci" data-x="${src[x].buka}">${isiJendela(k,x)}<span>🔒 ${src[x].buka} buku</span></button>`).join('')}</div><button class="btn w" id="x">Tutup</button>`,'lebar');
  on('[data-v]',b=>{setJendela(k,b.dataset.v||null);if(k==='tk'&&PILIH.tm===PILIH.tk)setJendela('tm',null);sfx('klik');tutup()});on('[data-x]',b=>toast(`Terbuka setelah kamu mencetak ${b.dataset.x} buku.`));on('#x',tutup)}
function siapkan(){if(putar)return;let mode=S.mode;const {tk,tm}=PILIH;
  modal(`<h2>Beri nama tokohmu</h2><div class="nms"><label><span>${tokohSvg(tk)}</span><input id="n1" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" value="${TOKOH[tk].nama}" aria-label="Nama tokoh"></label>${tm?`<label><span>${tokohSvg(tm)}</span><input id="n2" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" value="${TOKOH[tm].nama}" aria-label="Nama teman"></label>`:''}</div>
   <h3>Mau menulis dengan cara apa?</h3><div class="cara"><button data-m="bantu"><b>🧩 Dibantu</b>Pilih kata untuk melengkapi kalimat, lalu tambahkan kalimatmu.</button><button data-m="sendiri"><b>✍️ Tulis sendiri</b>Tulis semua kalimatnya sendiri. Ada pembuka kalimat dan bank kata.</button></div>
   <div class="row mid"><button class="btn w" id="x">Batal</button><button class="btn" id="go">Ayo mulai!</button></div>`,'lebar');
  const t=()=>document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));t();on('[data-m]',b=>{mode=b.dataset.m;t()});on('#x',tutup);
  on('#go',()=>{const r=(s,d)=>{const v=($(s)?.value||'').replace(/[<>{}\[\]|]/g,'').replace(/\s+/g,' ').trim();return v?v.replace(/(^|\s)([a-z])/g,(m,a,c)=>a+c.toUpperCase()):d};const nm=r('#n1',TOKOH[tk].nama);let nt=tm?r('#n2',TOKOH[tm].nama):'';if(nt&&nt.toLowerCase()===nm.toLowerCase())return toast('Beri nama yang berbeda untuk temannya, ya.');
    S.mode=mode;const b={id:S.no++,jadi:0,judul:'',penulis:S.nama,warna:(S.no)%6,...PILIH,nm,nt,mode,hal:[]};b.hal=['awal','masalah','usaha','akhir'].map(k=>halBaru(b,k));S.buku.push(b);save();pindah(()=>editor(b,0))})}

// ---------- menulis ----------
let ED=null;
const keluarEditor=b=>pindah(b.jadi?()=>baca(b):pabrik);
function editor(b,i){mood('menulis');const p=b.hal[i],B=BAGIAN[p.b];ED={b,i,p,sel:-1,tab:'Pembuka'};kepala('Cerita '+b.nm,()=>keluarEditor(b));
  const tanya=ganti(p.b==='masalah'?MASALAH[b.ms].tanya:B.tanya,b),akhir=i===b.hal.length-1;
  app.innerHTML=`<div class="edt"><section class="kiri"><div class="kanvas" id="kv"></div><div class="alat" id="al"></div></section>
   <section class="kanan"><div class="hls">${b.hal.map((x,j)=>`<button data-h="${j}" class="${j===i?'on':''} ${lengkap(x)?'ok':''}" aria-label="${BAGIAN[x.b].n}">${BAGIAN[x.b].ic}</button>`).join('')}${b.hal.length<7?'<button id="tb" class="tb" aria-label="Tambah halaman seru">＋</button>':''}<span class="ukr"><i id="uk"></i></span></div>
   <div class="tny"><button class="suara" id="bt" aria-label="Bacakan pertanyaan">🔊</button><div><h3>${B.ic} ${B.n}</h3><p>${esc(tanya)}</p></div></div>
   ${p.tpl?`<div class="tpl" id="tp"></div><label class="own" for="ta">Tambahkan kalimatmu sendiri:</label>`:''}
   <textarea id="ta" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="900" placeholder="${p.tpl?'Contoh: '+esc(ganti({awal:'Hari itu {n} memakai topi baru.',masalah:'"Oh, tidak!" seru {n}.',usaha:'{n} tidak mau menyerah.',akhir:'{n} pulang dengan hati gembira.',seru:'Jantung {n} berdebar kencang.'}[p.b],b)):'Tulis ceritamu di sini…'}"></textarea>
   <div class="kts"><div class="ktab" id="kt"></div><div class="kchip" id="kc"></div></div>
   <div class="nav"><button class="btn w s" id="pv" ${i?'':'disabled'}>◀ Sebelumnya</button><button class="btn m s" id="bc">🔊 Dengarkan</button>${akhir?'<button class="btn s" id="nx">🔍 Periksa cerita</button>':'<button class="btn s" id="nx">Lanjut ▶</button>'}</div></section></div>`;
  const ta=$('#ta');ta.value=p.t;gbrUlang();alat();if(p.tpl)tplUlang();chip();ukurBar();
  ta.oninput=()=>{p.t=ta.value;ukur(p,b);ukurBar();save();tandai()};
  on('[data-h]',x=>pindah(()=>editor(b,+x.dataset.h)));on('#tb',()=>{const at=b.hal.findIndex(x=>x.b==='akhir');b.hal.splice(at,0,halBaru(b,'seru'));save();toast('Halaman seru ditambahkan!');pindah(()=>editor(b,at))});
  on('#pv',()=>pindah(()=>editor(b,i-1)));on('#nx',()=>{if(!lengkap(p))return toast(p.tpl?'Lengkapi dulu kotak kuningnya, ya.':'Tulis sedikitnya satu kalimat dulu, ya.');akhir?mintaPeriksa(b):pindah(()=>editor(b,i+1))});
  $('#bt').onclick=()=>{diam();ucap(tanya)};$('#bc').onclick=()=>{diam();const t=teks(p,b).replace(/…/g,', ');t?ucap(t):toast('Tulis dulu, nanti kubacakan.')}}
const tandai=()=>document.querySelector(`[data-h="${ED.i}"]`)?.classList.toggle('ok',lengkap(ED.p));
function ukurBar(){const n=kataDi(teks(ED.p,ED.b)).length;$('#uk').textContent=n+' kata';$('#uk').parentNode.style.setProperty('--p',Math.min(100,n/(ED.p.tpl?35:20)*100)+'%')}
function tplUlang(){const {p,b}=ED;let k=0;$('#tp').innerHTML=bagian(p).map(x=>{if(x[0]!=='[')return esc(ganti(x,b));const i=k++,v=p.v[i],o=x.slice(1,-1).split('|');return `<button data-l="${i}" class="${v==null?'':'isi'}">${v==null?'pilih':esc(ganti(typeof v==='number'?o[v]:v,b))}</button>`}).join('');
  on('[data-l]',x=>{const i=+x.dataset.l,o=p.tpl.match(/\[[^\]]+\]/g)[i].slice(1,-1).split('|');
    modal(`<h2>Pilih yang kamu suka</h2><div class="opl">${o.map((t,j)=>`<button data-o="${j}" class="${p.v[i]===j?'on':''}">${esc(ganti(t,b))}</button>`).join('')}</div><div class="lain"><input id="kl2" maxlength="40" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="Atau tulis kata lain" value="${typeof p.v[i]==='string'?esc(p.v[i]):''}"><button class="btn m s" id="pk">Pakai</button></div>`);
    const set=v=>{p.v[i]=v;ukur(p,b);save();tutup();sfx('klik');tplUlang();ukurBar();tandai()};on('[data-o]',y=>set(+y.dataset.o));on('#pk',()=>{const v=$('#kl2').value.replace(/[{}\[\]|]/g,'').trim();if(!v)return toast('Tulis katanya dulu, ya.');set(v)})})}
function chip(){const tabs=['Pembuka',...Object.keys(KATA)];$('#kt').innerHTML=tabs.map(t=>`<button data-c="${t}" class="${t===ED.tab?'on':''}">${t}</button>`).join('');
  const L=ED.tab==='Pembuka'?BAGIAN[ED.p.b].mulai.map(x=>ganti(x,ED.b)):KATA[ED.tab];$('#kc').innerHTML=L.map((x,i)=>`<button data-w="${i}">${esc(x.trim())}${ED.tab==='Pembuka'?' …':''}</button>`).join('');
  // pointerdown dicegah agar papan ketik tidak tertutup
  document.querySelectorAll('.kts button').forEach(b=>b.onpointerdown=b.onmousedown=e=>e.preventDefault());
  on('[data-c]',b=>{ED.tab=b.dataset.c;chip()});on('[data-w]',b=>sisip(L[+b.dataset.w]))}
function sisip(w){const ta=$('#ta'),fok=document.activeElement===ta,a=ta.selectionStart??ta.value.length,z=ta.selectionEnd??a;let pre=ta.value.slice(0,a),pos=ta.value.slice(z);
  const awal=!pre.trim()||/[.!?]["”]?\s*$/.test(pre);if(pre&&!/\s$/.test(pre))pre+=' ';if(awal)w=kap(w);w=w.trimEnd()+' ';ta.value=pre+w+pos.trimStart();const c=(pre+w).length;ta.setSelectionRange(c,c);if(fok)ta.focus();ta.dispatchEvent(new Event('input'))}

// ---------- gambar halaman ----------
function gbrUlang(){const {p}=ED;$('#kv').innerHTML=adegan(p.h,{pilih:ED.sel});const sv=$('#kv svg');
  const ttk=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return [q.x,q.y]};let sr=null;
  sv.onpointerdown=e=>{const g=e.target.closest('.it');document.activeElement?.blur?.();if(!g){if(ED.sel>=0){ED.sel=-1;gbrUlang();alat()}return}
    const i=+g.dataset.i,o=p.h.it[i],[x,y]=ttk(e);sr={i,o,g,dx:o.x-x,dy:o.y-y,ganti:ED.sel!==i};try{sv.setPointerCapture(e.pointerId)}catch(_){}};
  sv.onpointermove=e=>{if(!sr)return;const [x,y]=ttk(e);sr.o.x=Math.round(Math.max(20,Math.min(780,x+sr.dx)));sr.o.y=Math.round(Math.max(70,Math.min(516,y+sr.dy)));sr.g.setAttribute('transform',`translate(${sr.o.x} ${sr.o.y}) scale(${sr.o.s||1})`)};
  sv.onpointerup=sv.onpointercancel=()=>{if(!sr)return;ED.sel=sr.i;const g=sr.ganti;sr=null;if(g)sfx('tap');save();gbrUlang();alat()}}
const PUNYA=()=>[...AWALSTIK,...STIK.filter(s=>S.st.includes(s.id))];
function alat(){const {p,b}=ED,o=p.h.it[ED.sel],A=$('#al');
  if(!o){A.innerHTML=`<button class="btn y s" id="sk">🎨 Tempel stiker</button><button class="btn w s" id="gt">🏞️ Ganti tempat</button><span class="grp">${SUASANA.map(([k,e,n])=>`<button data-s="${k}" class="${p.h.s===k?'on':''}" aria-label="${n}">${e}</button>`).join('')}</span><small>Ketuk dan geser tokohnya!</small>`;
    on('[data-s]',x=>{p.h.s=x.dataset.s;save();gbrUlang();alat()});on('#sk',bukaStiker);on('#gt',()=>{modal(`<h2>Pindah ke mana?</h2><div class="plh p-tp">${bisa(TEMPAT).map(x=>`<button data-v="${x}" class="${p.h.t===x?'on':''}">${isiJendela('tp',x)}${TEMPAT[x].n}</button>`).join('')}</div><button class="btn w" id="x">Tutup</button>`,'lebar');on('[data-v]',x=>{p.h.t=x.dataset.v;save();tutup();gbrUlang()});on('#x',tutup)});return}
  A.innerHTML=`${o.k==='tokoh'?`<span class="grp">${EKS.map(([k,e,n])=>`<button data-e="${k}" class="${o.ex===k?'on':''}" aria-label="${n}">${e}</button>`).join('')}</span>`:''}<span class="grp"><button data-z="-.15" aria-label="Kecilkan">➖</button><button data-z=".15" aria-label="Besarkan">➕</button><button id="fl" aria-label="Balik arah">↔️</button>${o.k==='stiker'?'<button id="hp" aria-label="Hapus stiker">🗑️</button>':''}</span><button class="btn m s" id="sl">Selesai</button>`;
  on('[data-e]',x=>{o.ex=x.dataset.e;save();gbrUlang();alat()});on('[data-z]',x=>{o.s=Math.max(.4,Math.min(o.k==='tokoh'?1.7:2.4,(o.s||1)+ +x.dataset.z));save();gbrUlang()});on('#fl',()=>{o.f=o.f?0:1;save();gbrUlang()});on('#hp',()=>{p.h.it.splice(ED.sel,1);ED.sel=-1;save();gbrUlang();alat()});on('#sl',()=>{ED.sel=-1;gbrUlang();alat()})}
function bukaStiker(){const {p}=ED;if(p.h.it.length>=14)return toast('Gambarnya sudah penuh. Hapus satu stiker dulu, ya.');const L=PUNYA();
  modal(`<h2>Pilih stiker</h2><div class="stk">${L.map((s,i)=>`<button data-i="${i}" aria-label="${s.n}">${s.e}</button>`).join('')}</div><p class="soft">Kamu punya ${L.length} stiker. Cari stiker baru di Koleksi!</p><button class="btn w" id="x">Tutup</button>`,'lebar');
  on('#x',tutup);on('[data-i]',x=>{const s=L[+x.dataset.i],lgt=['☀️','⭐','🐦','🦋','🎈','🌈','🚁'].includes(s.e);p.h.it.push({k:'stiker',e:s.e,x:340+Math.floor(Math.random()*130),y:lgt?150:508,s:1});ED.sel=p.h.it.length-1;sfx('tempel');if(!p.hs||p.hs<6){p.hs=(p.hs||0)+1;catat('hias')}save();tutup();gbrUlang();alat()})}

// ---------- pemeriksa cerita ----------
function mintaPeriksa(b){const k=b.hal.findIndex(p=>!lengkap(p));if(k>=0){pindah(()=>editor(b,k));return toast(`Halaman "${BAGIAN[b.hal[k].b].n}" belum selesai.`)}pindah(()=>periksaLayar(b,0))}
function periksaLayar(b,beres){mood('menulis');kepala('Mesin Pemeriksa',()=>pindah(()=>editor(b,b.hal.length-1)));let h=null,p,i;
  for(i=0;i<b.hal.length;i++){p=b.hal[i];p.t=p.t.replace(/[ \t]{2,}/g,' ');if(p.t.trim()&&(h=periksa(p.t,[b.nm,b.nt].filter(Boolean),p.abai||[])))break}
  if(!h){save();sfx('ok');app.innerHTML=`<div class="prk"><div class="kartuP"><div class="lamp ok">✅</div><h2>Ceritamu sudah rapi!</h2><p>${beres?`Kamu merapikan ${beres} bagian. Matamu jeli sekali!`:'Mesin tidak menemukan yang perlu dirapikan. Hebat!'}</p><p class="soft">Mesin hanya memeriksa ejaan dan tanda baca. Kamu tetap boleh mengubah ceritamu kapan saja.</p><div class="row mid"><button class="btn w" id="ub">Ubah cerita</button><button class="btn" id="go">Buat sampul ▶</button></div></div></div>`;
    on('#ub',()=>pindah(()=>editor(b,0)));on('#go',()=>pindah(()=>buatSampul(b)));return}
  const a=p.t.slice(Math.max(0,h.i-34),h.i),z=p.t.slice(h.i+h.l,h.i+h.l+34),pr=h.i>34?'…':'',ps=h.i+h.l+34<p.t.length?'…':'';
  app.innerHTML=`<div class="prk"><div class="kartuP"><div class="lamp">🔍</div><h2>Ada yang bisa dirapikan</h2><p class="soft">Halaman ${i+1}: ${BAGIAN[p.b].n}</p><div class="cup">${pr}${esc(a)}<mark>${esc(h.dari)}</mark>${esc(z)}${ps}</div><div class="help"><b>${h.r.n}</b><br>${h.r.tip}</div><div class="cup jd">${pr}${esc(a)}<mark>${esc(h.jadi)}</mark>${esc(z)}${ps}</div>
   <div class="row mid"><button class="btn w" id="bi">Biarkan</button><button class="btn w" id="ub">Ubah sendiri</button><button class="btn m" id="ok">Rapikan!</button></div></div></div>`;
  on('#ok',()=>{p.t=p.t.slice(0,h.i)+h.jadi+p.t.slice(h.i+h.l);S.per[h.r.id]=(S.per[h.r.id]||0)+1;p.abai=[];sfx('ok');save();periksaLayar(b,beres+1)});
  on('#bi',()=>{(p.abai=p.abai||[]).push(h.kunci);save();periksaLayar(b,beres)});on('#ub',()=>{pindah(()=>editor(b,i));const t=$('#ta');t.focus();t.setSelectionRange(h.i,h.i+h.l)})}

// ---------- sampul dan cetak ----------
function buatSampul(b){kepala('Buat sampul',()=>pindah(()=>editor(b,b.hal.length-1)));const M=MASALAH[b.ms],sar=[M.judul,`${b.nm} yang Hebat`,b.nt?`${b.nm} dan ${b.nt}`:`Kisah ${b.nm}`,`Petualangan ${b.nm} ${TEMPAT[b.tp].f}`];
  app.innerHTML=`<div class="spl"><div id="pv2"></div><div class="fm"><label>Judul cerita<input id="jd" maxlength="42" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Tulis judulmu" value="${esc(b.judul)}"></label><div class="sar">${sar.map(s=>`<button data-j="${esc(s)}">${esc(s)}</button>`).join('')}</div><label>Nama penulis<input id="pn" maxlength="24" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Namamu" value="${esc(b.penulis||S.nama)}"></label><div class="wrn">${WARNA.map((w,i)=>`<button data-w="${i}" style="background:${w}" aria-label="Warna sampul ${i+1}"></button>`).join('')}</div><button class="btn big" id="ct">🖨️ ${b.jadi?'Cetak ulang':'Cetak buku!'}</button></div></div>`;
  const lihat=()=>{$('#pv2').innerHTML=sampul({...b,judul:b.judul||'Judul ceritamu'},{cls:'bsr'});document.querySelectorAll('[data-w]').forEach(x=>x.classList.toggle('on',+x.dataset.w===b.warna))};lihat();
  $('#jd').oninput=e=>{b.judul=e.target.value.trimStart();save();lihat()};$('#pn').oninput=e=>{b.penulis=e.target.value.trimStart();save();lihat()};on('[data-j]',x=>{b.judul=x.dataset.j;$('#jd').value=b.judul;save();lihat()});on('[data-w]',x=>{b.warna=+x.dataset.w;save();lihat()});
  on('#ct',()=>{if(!b.judul.trim())return toast('Beri judul dulu, ya.');b.judul=b.judul.trim();b.penulis=$('#pn').value.trim();S.nama=b.penulis||S.nama;cetak(b)})}
function puji(b){const own=b.hal.map(p=>p.t).join(' '),w=kataDi(own),L=[],sf=new Set(w.filter(x=>SIFAT.has(x))),sb=new Set(w.filter(x=>SAMBUNG.has(x)));
  if(/["“][^"”]{2,}["”]/.test(own))L.push('Tokohmu berbicara dengan dialog. Ceritanya jadi hidup!');if(sf.size>=3)L.push(`Kamu memakai ${sf.size} kata sifat dan perasaan, misalnya "${[...sf][0]}".`);if(sb.size>=3)L.push(`Kalimatmu tersambung rapi dengan ${sb.size} kata penghubung.`);if(b.hal.length>4)L.push(`Ceritamu panjang, ada ${b.hal.length} halaman!`);if(w.length>=30)L.push(`Kamu menulis ${w.length} kata sendiri. Hebat!`);
  if(!L.length)L.push('Ceritamu punya awal, masalah, usaha, dan akhir. Lengkap!');return L.slice(0,2)}
function cetak(b){const baru=!b.jadi;GEN++;const g=GEN;mood('pesta');sfx('cetak');kepala('Buku sedang dicetak');
  app.innerHTML=`<div class="ctk">${BATA}<div class="gr1">${gir('#ffcf3f',12)}</div><div class="gr3">${gir('#7fd8be',10)}</div><div class="prs"><div class="crb"><i></i><i></i><i></i></div><div class="mlt"></div></div><div class="klr">${sampul(b,{cls:'bsr'})}</div></div>`;
  if(baru){b.jadi=Date.now();stat().buku++}let n=0,bk=[];if(!b.hadiah){b.hadiah=1;n=10+2*b.hal.length+Math.min(20,Math.floor(kataDi(b.hal.map(p=>p.t).join(' ')).length/4));S.gir+=n;const c=jadi().length;bk=[...Object.values(TOKOH),...Object.values(TEMPAT)].filter(x=>x.buka===c).map(x=>x.n)}const lc=cekLencana();save();
  setTimeout(()=>{if(g!==GEN)return;sfx('pesta');confetti();modal(`<div class="mini">${sampul(b,{cls:'bsr'})}</div><h2>${baru?'Bukumu sudah jadi!':'Bukumu diperbarui!'}</h2>${puji(b).map(x=>`<p>${esc(x)}</p>`).join('')}${n?`<p class="gd"><i>${gir('#f0a818',8)}</i>+${n} gir</p>`:''}${bk.length?`<p><b>🔓 Terbuka: ${bk.join(' dan ')}!</b></p>`:''}${lc.map(l=>`<p><b>${l[0]} Lencana baru: ${l[1]}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="pb">Ke pabrik</button><button class="btn" id="bb">📖 Baca bukuku</button></div>`);kepala('Pabrik Cerita',()=>pindah(pabrik));on('#pb',()=>pindah(pabrik));on('#bb',()=>pindah(()=>baca(b)))},2500)}

// ---------- membaca ----------
function baca(b,i=0,auto=false){mood('baca');const N=b.hal.length+2;kepala(b.judul,()=>pindah(rak));
  const p=b.hal[i-1],ks=i===0?[b.judul+'.',b.penulis?'Karya '+b.penulis+'.':'']:p?kalimat(teks(p,b)):['Tamat.'];
  app.innerHTML=`<div class="bca"><div class="hal ${p?'':'solo'}">${i===0?sampul(b,{cls:'bsr'}):p?`<div class="gb">${adegan(p.h)}</div><div class="tx">${ks.map((k,j)=>`<span data-k="${j}">${esc(k)}</span>`).join(' ')}<b class="no">${i}</b></div>`:`<div class="tmt"><h2>Tamat</h2><div class="tkh">${tokohSvg(b.tk)}${b.tm?tokohSvg(b.tm):''}</div><p>${b.penulis?'Ditulis oleh '+esc(b.penulis):''}</p><div class="row mid"><button class="btn w s" id="ul">Baca lagi</button><button class="btn w s" id="ed">✏️ Ubah</button><button class="btn m s" id="pr">🖨️ Cetak di kertas</button></div></div>`}</div>
   <div class="nav"><button class="btn w" id="pv" ${i?'':'disabled'} aria-label="Halaman sebelumnya">◀</button><button class="btn y" id="sr">${auto?'⏹ Berhenti':'🔊 Bacakan'}</button><button class="btn" id="nx" ${i<N-1?'':'disabled'} aria-label="Halaman berikutnya">▶</button></div></div>`;
  const ke=(j,a)=>{sfx('halaman');pindah(()=>baca(b,j,a))};
  $('#pv').onclick=()=>ke(i-1);$('#nx').onclick=()=>ke(i+1);on('#ul',()=>ke(0));on('#ed',()=>pindah(()=>editor(b,0)));on('#pr',()=>kertas(b));
  if(i===N-1){if(S.har?.bc!==b.id){misi().bc=b.id;catat('baca');save()}}
  const g=GEN,jalan=j=>{if(g!==GEN)return;document.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('kini',+x.dataset.k===j));while(j<ks.length&&!ks[j])j++;if(j>=ks.length){if(i<N-1)setTimeout(()=>g===GEN&&BACA===no&&ke(i+1,true),700);else $('#sr').textContent='🔊 Bacakan';return}ucap(ks[j],ok=>ok?jalan(j+1):gagal())};let no=BACA;
  const gagal=()=>{const s=$('#sr');if(s&&g===GEN){s.textContent='🔊 Bacakan';auto=false}};
  $('#sr').onclick=()=>{if(auto){diam();document.querySelectorAll('.kini').forEach(x=>x.classList.remove('kini'));auto=false;$('#sr').textContent='🔊 Bacakan'}else{diam();no=BACA;auto=true;$('#sr').textContent='⏹ Berhenti';jalan(0)}};
  if(auto){no=BACA;setTimeout(()=>g===GEN&&jalan(0),350)}}
function kertas(b){$('#kertas').innerHTML=`<div class="lbr dpn">${sampul(b,{cls:'bsr'})}</div>${b.hal.map((p,i)=>`<div class="lbr"><div class="gb">${adegan(p.h)}</div><p>${esc(teks(p,b))}</p><b>${i+1}</b></div>`).join('')}`;setTimeout(()=>window.print(),80)}
function rak(){mood('baca');kepala('Rak buku',()=>pindah(pabrik));const j=jadi().sort((a,b)=>b.jadi-a.jadi),d=draf().reverse(),nx=PANGKAT.find(p=>p[0]>j.length);
  app.innerHTML=`<div class="page"><div class="pkt"><span>🖋️</span><div><h2>${pangkat()}</h2><p>${j.length} buku sudah dicetak. ${nx?`${nx[0]-j.length} buku lagi untuk menjadi ${nx[1]}.`:'Kamu ada di pangkat tertinggi!'}</p></div></div>${d.length?`<h3>Sedang ditulis</h3><div class="rk">${d.map(b=>`<button data-b="${b.id}">${sampul(b,{cls:'kc'})}<em>Lanjut tulis</em></button>`).join('')}</div>`:''}<h3>Buku karyaku</h3>${j.length?`<div class="rk">${j.map(b=>`<button data-b="${b.id}">${sampul(b,{cls:'kc'})}</button>`).join('')}</div>`:'<p class="soft">Rakmu masih kosong. Ayo rakit cerita pertamamu!</p><button class="btn" id="br" style="margin-top:12px">Buat cerita</button>'}</div>`;
  on('#br',()=>pindah(pabrik));on('[data-b]',x=>{const b=cari(+x.dataset.b);pindah(()=>b.jadi?baca(b):editor(b,mulaiDari(b)))})}

// ---------- Bengkel Kalimat ----------
function soalBengkel(){const A=acak(SUSUN).slice(0,2).map(x=>({jenis:'susun',judul:'Susun menjadi kalimat',ic:'🧱',urut:x,tip:'Cari kata berhuruf kapital untuk awal kalimat. Bagian yang bertanda titik ada di akhir.'}));
  const B=acak(SMBG).slice(0,2).map(x=>{const [q,a,b,c,tip]=x.split('|');return {jenis:'opsi',judul:'Pilih kata penghubung',ic:'🔗',q,ops:acak([a,b,c]),ans:a,tip}});
  const C=acak(RAPI).slice(0,2).map(x=>{const [a,b,c,tip]=x.split('|');return {jenis:'opsi',judul:'Mana yang ditulis dengan benar?',ic:'🔍',q:'',ops:acak([a,b,c]),ans:a,tip,pjg:1}});
  const D=acak(ARTI).slice(0,1).map(x=>{const [q,a,b,c,tip]=x.split('|');return {jenis:'opsi',judul:'Tebak katanya',ic:'💡',q,ops:acak([a,b,c]),ans:a,tip}});
  const E=acak(URUT).slice(0,1).map(x=>({jenis:'urut',judul:'Urutkan kejadiannya',ic:'🎞️',urut:x,tip:'Pikirkan apa yang terjadi paling awal, lalu sesudahnya.'}));return acak([...A,...B,...C,...D]).concat(E)}
function bengkel(){mood('bengkel');const Q=soalBengkel();let i=0,benar=0,salah=0;const g=GEN;kepala('Bengkel Kalimat',()=>pindah(pabrik));
  const maju=()=>{i++;i<Q.length?soal():usai()};
  const selesai=(q)=>{if(!salah)benar++;S.bk[salah?'no':'ok']++;save();sfx('ok');$('#fb').innerHTML=`<div class="help ok"><b>${salah?'Nah, sekarang benar!':pick(['Tepat sekali!','Hebat!','Mantap!','Benar!'])}</b> ${q.jenis==='opsi'?q.tip:''}</div><button class="btn m" id="lj">Lanjut ▶</button>`;on('#lj',maju)};
  const keliru=q=>{salah++;sfx('no');$('#fb').innerHTML=`<div class="help"><b>Belum tepat, coba lagi.</b> ${q.jenis==='opsi'&&salah<2?'Baca pelan-pelan semua pilihannya.':q.tip}</div>`};
  function soal(){salah=0;const q=Q[i];app.innerHTML=`<div class="bkl"><div class="rel">${Q.map((_,j)=>`<i class="${j<i?'ok':j===i?'kini':''}">${gir(j<i?'#ffcf3f':j===i?'#fff':'#b5557e',8)}</i>`).join('')}</div><div class="kartuP"><h2>${q.ic} ${q.judul}</h2><div id="so"></div><div id="fb"></div></div></div>`;
    if(q.jenis==='opsi'){$('#so').innerHTML=`${q.q?`<p class="ql">${esc(q.q).replace('___','<u></u>')}</p>`:''}<div class="ops ${q.pjg?'pj':''}">${q.ops.map((x,j)=>`<button data-o="${j}">${esc(x)}</button>`).join('')}</div>`;let kunci=false;
      document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(kunci)return;if(q.ops[+b.dataset.o]===q.ans){kunci=true;b.classList.add('ok');const u=$('.ql u');if(u){u.textContent=q.ans;u.classList.add('isi')}selesai(q)}else{b.classList.add('bad');b.disabled=true;keliru(q)}})}
    else{let ks;do ks=acak(q.urut.map((x,j)=>j));while(ks.every((x,j)=>x===j));let pil=[],kunci=false;const U=q.jenis==='urut';
      const gbr=()=>{$('#so').innerHTML=`<div class="rkt ${U?'v':''}">${q.urut.map((_,j)=>pil[j]!=null?`<button data-p="${j}">${U?`<b>${j+1}</b>`:''}${esc(q.urut[pil[j]])}</button>`:`<span>${U?j+1:''}</span>`).join('')}</div><div class="kpg ${U?'v':''}">${ks.map(x=>`<button data-a="${x}" ${pil.includes(x)?'disabled':''}>${esc(q.urut[x])}</button>`).join('')}</div>`;
        if(kunci){document.querySelectorAll('.rkt button').forEach(b=>b.classList.add('ok'));return}
        on('[data-p]',b=>{pil.splice(+b.dataset.p,1);gbr()});on('[data-a]',b=>{pil.push(+b.dataset.a);if(pil.length===q.urut.length){if(pil.every((x,j)=>x===j)){kunci=true;gbr();return selesai(q)}keliru(q);let k=0;while(pil[k]===k)k++;gbr();document.querySelectorAll('.rkt button').forEach((b,j)=>j>=k&&b.classList.add('bad'));const n=pil.slice(0,k);setTimeout(()=>{if(g===GEN&&!kunci&&pil.length===q.urut.length){pil=n;gbr()}},900)}else gbr()})};gbr()}}
  function usai(){const n=4+benar;S.bk.ronde++;stat().bengkel++;dapat(n);catat('bengkel');const lc=cekLencana();save();sfx('pesta');confetti();modal(`<div class="emo" style="font-size:90px">🔧</div><h2>${benar} dari ${Q.length} langsung benar!</h2><p>${benar>=7?'Kalimatmu sekuat baja!':benar>=4?'Kerja bagus, Montir Kalimat!':'Kamu tidak menyerah. Itu yang terpenting!'}</p><p class="gd"><i>${gir('#f0a818',8)}</i>+${n} gir</p>${lc.map(l=>`<p><b>${l[0]} Lencana baru: ${l[1]}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="x">Ke pabrik</button><button class="btn" id="lg">Main lagi</button></div>`);on('#x',()=>pindah(pabrik));on('#lg',()=>pindah(bengkel))}
  soal()}

// ---------- misi dan koleksi ----------
function halMisi(){const h=misi(),semua=h.ids.every(id=>h.ok[id]);kepala('Misi harian',()=>pindah(pabrik));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk mendapat satu kapsul stiker gratis.</p><div class="misi">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="mt">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 10 gir</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
   <div class="row mid" style="margin:18px 0"><button class="btn" id="kp" ${semua&&!h.kapsul?'':'disabled'}>${h.kapsul?'Kapsul hari ini sudah dibuka':'🎁 Buka kapsul misi'}</button></div><h3>Hari misi selesai: ${S.cap}</h3><p class="soft">Hitungan ini tidak pernah berkurang walau ada hari yang terlewat.</p></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;dapat(10);sfx('gir');save();halMisi()});on('#kp',()=>{h.kapsul=true;S.cap++;const lc=cekLencana();save();kapsul(true,()=>{halMisi();if(lc.length)toast('Lencana baru: '+lc[0][1])})})}
function kapsul(gratis,sesudah){const sisa=STIK.filter(s=>!S.st.includes(s.id));if(!sisa.length){if(gratis){dapat(20);save();toast('Stikermu sudah lengkap! Kamu mendapat 20 gir.')}return sesudah()}
  if(!gratis){if(S.gir<20)return toast(`Kumpulkan ${20-S.gir} gir lagi untuk satu kapsul.`);dapat(-20)}const s=pick(sisa);S.st.push(s.id);const penuh=SETS[s.set].it.every((_,j)=>S.st.includes(s.set*8+j));if(penuh)dapat(25);save();const c=WARNA[s.set];
  modal(`<h2>Ketuk kapsulnya!</h2><button id="bp" class="kps" aria-label="Buka kapsul">${KAPSUL(c,0)}</button>`);
  $('#bp').onclick=()=>{sfx('kapsul');$('#bp').disabled=true;$('#bp').innerHTML=KAPSUL(c,1);setTimeout(()=>{confetti();modal(`<div class="emo" style="font-size:120px">${s.e}</div><h2>${s.n}</h2><p>Stiker ini bisa kamu tempel di gambar ceritamu.</p>${penuh?`<p><b>${SETS[s.set].n} lengkap! +25 gir</b></p>`:''}<button class="btn m" id="x">Simpan</button>`);on('#x',()=>{tutup();sesudah()})},520)}}
function koleksi(tab){kepala('Koleksi',()=>pindah(pabrik));
  const isi={stiker:()=>`<div class="row" style="margin-bottom:6px"><button class="btn y" id="bl" ${S.gir<20||S.st.length>=48?'disabled':''}>🎁 Buka kapsul (20 gir)</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${SETS.map((s,i)=>`<h3>${s.n} (${s.it.filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb s8">${s.it.map((x,j)=>S.st.includes(i*8+j)?`<div><div class="em">${x.e}</div>${x.n}</div>`:'<div class="no"><div class="em">?</div>Belum ada</div>').join('')}</div>`).join('')}`,
   tokoh:()=>`<p class="soft">Cetak buku untuk membuka tokoh dan tempat baru.</p><h3>Tokoh</h3><div class="alb s5">${Object.entries(TOKOH).map(([k,x])=>buka(x)?`<div>${tokohSvg(k)}${x.n}</div>`:`<div class="no sil">${tokohSvg(k)}🔒 ${x.buka} buku</div>`).join('')}</div><h3>Tempat</h3><div class="alb s4">${Object.entries(TEMPAT).map(([k,x])=>`<div class="${buka(x)?'':'no sil'}">${adegan({t:k,s:'siang',it:[]})}${buka(x)?x.n:`🔒 ${x.buka} buku`}</div>`).join('')}</div>`,
   lencana:()=>`<div class="alb s4">${LENCANA.map((l,i)=>`<div class="${S.lc.includes(i)?'':'no'}"><div class="em">${S.lc.includes(i)?l[0]:'?'}</div><b>${l[1]}</b><br>${l[2]}</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['tokoh','Tokoh dan tempat'],['lencana',`Lencana ${S.lc.length}/${LENCANA.length}`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-t]',b=>koleksi(b.dataset.t));on('#bl',()=>kapsul(false,()=>koleksi('stiker')))}

// ---------- orang tua ----------
function ortu(){kepala('Untuk orang tua',()=>pindah(pabrik));const j=jadi(),mg=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return S.hist[hari(d)]||{}}).reduce((a,x)=>a+(x.kata||0),0),pr=Object.entries(S.per).sort((a,b)=>b[1]-a[1]);
  app.innerHTML=`<div class="page"><div class="stat"><div><b>${j.length}</b>buku selesai</div><div><b>${S.kata}</b>kata ditulis sendiri</div><div><b>${mg}</b>kata dalam 7 hari terakhir</div><div><b>${S.bk.ronde}</b>putaran Bengkel Kalimat</div></div>
  <h3>Yang sering dirapikan</h3>${pr.length?`<ul>${pr.slice(0,5).map(([k,n])=>{const r=ATURAN.find(x=>x.id===k);return `<li><b>${r.n}</b>, ${n} kali. ${r.tip}</li>`}).join('')}</ul>`:'<p class="soft">Belum ada catatan. Daftar ini terisi setelah anak memakai Mesin Pemeriksa.</p>'}
  <h3>Cara mendampingi</h3><ul><li>Mulai dari cara Dibantu. Setelah lancar, coba Tulis sendiri.</li><li>Tanyakan isi ceritanya dulu, baru ejaannya. Misalnya, "Mengapa tokohmu takut?"</li><li>Minta anak membacakan bukunya untuk keluarga.</li></ul>
  <h3>Semua cerita</h3><p class="soft">Cerita tersimpan di iPad ini saja. Simpan salinannya sesekali.</p><div class="row" style="margin:10px 0"><button class="btn m s" id="sa" ${j.length?'':'disabled'}>📋 Salin semua cerita</button></div><div class="dft">${S.buku.slice().reverse().map(b=>`<div><span>${esc(b.judul||'Draf cerita '+b.nm)}${b.jadi?'':' (belum selesai)'}</span><button class="btn w s" data-d="${b.id}">Hapus</button></div>`).join('')}</div></div>`;
  on('#sa',()=>{const t=j.map(b=>`${b.judul}\n${b.penulis?'Karya '+b.penulis+'\n':''}\n${b.hal.map(p=>teks(p,b)).join('\n\n')}`).join('\n\n----------\n\n');navigator.clipboard?.writeText(t).then(()=>toast('Semua cerita sudah disalin. Tempel di Catatan atau pesan.'),()=>toast('Tidak bisa menyalin di perangkat ini.'))});
  on('[data-d]',x=>{const b=cari(+x.dataset.d);modal(`<h2>Hapus cerita ini?</h2><p>${esc(b.judul||'Draf cerita '+b.nm)} akan hilang dan tidak bisa dikembalikan.</p><div class="row mid"><button class="btn w" id="tdk">Batal</button><button class="btn" id="ya">Hapus</button></div>`);on('#tdk',tutup);on('#ya',()=>{S.buku=S.buku.filter(y=>y!==b);save();tutup();ortu()})})}

// ---------- papan ketik iPad ----------
const VV=window.visualViewport;
function ukurLayar(){if(!VV)return;const k=innerHeight-VV.height>140&&/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');document.body.classList.toggle('ketik',k);document.body.style.height=k?VV.height+'px':'';if(k)scrollTo(0,0)}
VV?.addEventListener('resize',ukurLayar);VV?.addEventListener('scroll',ukurLayar);
document.addEventListener('focusout',()=>setTimeout(ukurLayar,120));
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
pabrik();
