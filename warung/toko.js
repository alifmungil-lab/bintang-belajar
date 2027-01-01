const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-warung-v1',HSTIK=5000;
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={tab:0,lv:{},st:[],org:{},punya:{},h:{atap:0,dinding:0,papan:0,lampu:0,tanam:0,hewan:0,depan:0,langit:0},sk:{},hist:{},har:null,cap:0,jaga:0,baju:0,nama:'Warung Ceria',best:0,buka:false,baru:true};
try{const o=JSON.parse(localStorage.getItem(LS)||'{}');Object.assign(S,o,{h:{...S.h,...o.h}})}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},B=null,PAD=null;
const nanti=(f,ms)=>{const g=GEN;setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;B=null;PAD=null;tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2800)}
function confetti(){const e=['⭐','🎉','✨','🪙','🎊'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h){$('#modal').innerHTML=`<div class="win" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const gerak=(e,k,o)=>e?.animate&&e.animate(k,o);
const aman=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);
const jagaSvg=(m='senang',j=S.jaga,w=S.baju)=>orang({r:PENJAGA[j][1],b:BAJU[w],k:PENJAGA[j][1]==='hijab'?'#ffcb2e':'#2c3550',x:'celemek'},m);
const kc=n=>n<1000?'kn':'';

// ---------- kemajuan ----------
const sel=(i,j)=>S.lv[i+'-'+j]||0,bintangToko=i=>jml([0,1,2,3,4].map(j=>sel(i,j)));
const tokoBuka=i=>S.buka||i===0||sel(i-1,2)>0,hariBuka=(i,j)=>tokoBuka(i)&&(S.buka||j===0||sel(i,j-1)>0);
const stat=()=>S.hist[hari()]=S.hist[hari()]||{ok:0,no:0,layan:0};
const bin=(k,ok)=>{const v=S.sk[k]=S.sk[k]||[0,0];v[ok?0:1]++;if(v[0]+v[1]>24){v[0]*=.75;v[1]*=.75}stat()[ok?'ok':'no']++};
function tabung(n){S.tab+=n;const k=$('#kn');if(k)k.textContent=rp(S.tab)}

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;
    S.har={d,ids:[n%2?'layan':'tutup','tepat',['kilat','pecah','bintang'][(n>>>3)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,m.max?Math.max(old,n):old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala ----------
function kepala(judul,back,tengah=''){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1>${tengah}<span class="pill" aria-label="Tabungan">🐷 <span id="kn">${rp(S.tab)}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- beranda ----------
const tegak=()=>innerHeight>innerWidth;
function beranda(){mood('buka');kepala('Warung Cilik');const amb=siapAmbil();
  app.innerHTML=`<div class="rumah">${warung(S.h,aman(S.nama),jagaSvg(),tegak())}<div class="cta"><button class="btn" id="bw">Buka Warung!</button></div></div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="kl"><i>📔</i>Koleksi${S.tab>=HSTIK&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="hs"><i>🎨</i>Hias warung</button><button id="kt"><i>⚡</i>Kasir Kilat</button><button id="pc"><i>🐷</i>Pecah Celengan</button><button id="bm"><i>📖</i>Buku Kasir</button><button id="lg"><i>🧒</i>Aku</button></nav>`;
  on('#bw',()=>pindah(pilihToko));on('#ms',()=>pindah(halMisi));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#hs',()=>pindah(()=>hias(0)));on('#kt',mulaiKilat);on('#pc',()=>pindah(celengan));on('#bm',()=>pindah(()=>buku('uang')));on('#lg',()=>pindah(aku))}
const pita=c=>`<svg class="tn" viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">${[...Array(10)].map((_,i)=>`<path d="M${i*30} 0h30v18a15 15 0 0 1-30 0Z" fill="${i%2?'#fff':c}"/>`).join('')}</svg>`;
function pilihToko(){mood('buka');kepala('Mau jualan di mana?',()=>pindah(beranda));
  app.innerHTML=`<div class="page"><div class="toko">${TOKO.map((t,i)=>{const b=tokoBuka(i);return `<button data-i="${i}" class="${b?'':'lock'}">${pita(t.w)}<span class="ik">${barang(t.ik)}</span><b>${b?'':'🔒 '}${t.n}</b><small>${b?t.t:`Selesaikan hari ke-3 di ${TOKO[i-1].n}`}</small><span class="bt" style="font-size:18px;color:var(--ink);letter-spacing:0;font-weight:800"><b style="color:#d08c00">★</b> ${bintangToko(i)} dari 15</span></button>`}).join('')}</div></div>`;
  on('[data-i]',b=>{const i=+b.dataset.i;if(!tokoBuka(i))return toast(`Selesaikan hari ke-3 di ${TOKO[i-1].n} dulu, ya!`);pindah(()=>pilihHari(i))})}
function pilihHari(i){mood('buka');const t=TOKO[i];let nx=[0,1,2,3,4].find(j=>!sel(i,j));kepala(t.n,()=>pindah(pilihToko));
  app.innerHTML=`<div class="page" style="--c:${t.w}"><div class="ktoko"><span>${barang(t.ik,true)}</span><div><h2>${t.n}</h2><p class="soft">${t.t}</p></div></div><div class="hari">${t.hari.map((h,j)=>{const b=hariBuka(i,j);return `<button data-j="${j}" class="${b?'':'lock'} ${b&&j===nx?'next':''}"><span class="no">${b?j+1:'🔒'}</span><span class="tx">Hari ke-${j+1}: ${h.t}<small>${h.c||4} pelanggan</small></span><span class="bt">${bint(sel(i,j))}</span></button>`}).join('')}</div></div>`;
  on('[data-j]',b=>{const j=+b.dataset.j;if(!hariBuka(i,j))return toast(`Selesaikan hari ke-${j} dulu, ya!`);pindah(()=>jual(i,j))})}

// ---------- papan angka ----------
// PAD: {inp, tampil(teks), kirim(angka)}
const tombol=ok=>`<div class="keys">${[1,2,3,'⌫',4,5,6,'00',7,8,9,'000',0,ok].map(k=>`<button data-k="${k===ok?'ok':k}" class="${k==='⌫'?'del':k===ok?'go':typeof k==='string'?'nol':''}" ${k==='⌫'?'aria-label="Hapus"':''}>${k}</button>`).join('')}</div>`;
function pasangPad(tampil,kirim){PAD={inp:'',tampil,kirim};document.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>tekan(b.dataset.k));tampil('')}
function tekan(k){if(!PAD||PAD.kunci||!$('#modal').hidden||!$('.keys'))return;
  if(k==='ok'){if(PAD.inp)PAD.kirim(+PAD.inp);return}sfx('tap');
  PAD.inp=k==='⌫'?PAD.inp.slice(0,-1):String(+(PAD.inp+k).slice(0,6)||'');PAD.tampil(PAD.inp?titik(PAD.inp):'')}
addEventListener('keydown',e=>{if(!PAD||e.target.tagName==='INPUT')return;if(/^\d$/.test(e.key))tekan(e.key);else if(e.key==='Backspace')tekan('⌫');else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')tekan('ok')});
function goyang(e){e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}
function bantuan(h,akhir){const e=$('#hl');if(!e)return;e.innerHTML=`<div class="help ${akhir?'akhir':''}"><div>${h}</div><button class="suara" aria-label="Bacakan bantuan">🔊</button></div>`;e.querySelector('button').onclick=()=>baca(h.replace(/<svg[\s\S]*?<\/svg>/g,''));e.scrollIntoView({block:'nearest'})}

// ---------- melayani pelanggan ----------
function undang(n){const L=shuffle(ORG.map((_,i)=>i).filter(i=>!ORG[i].z)).sort((a,b)=>(S.org[a]?1:0)-(S.org[b]?1:0)+(Math.random()-.5)*1.6).slice(0,n);
  if(Object.keys(S.org).length&&Math.random()<.4){const z=ORG.map((_,i)=>i).filter(i=>ORG[i].z);const b=z.filter(i=>!S.org[i]);L[ri(1,n-1)]=pick(b.length&&Math.random()<.7?b:z)}return shuffle(L)}
function jual(ti,hi){const q=buatHari(ti,hi),t=TOKO[ti];B={ti,hi,t,h:t.hari[hi],q,org:undang(q.length),i:0,miss:0,langkah:0,jual:0,untung:0,baru:[],ulang:()=>pindah(()=>jual(ti,hi))};mood(t.lagu);
  app.innerHTML=`<div class="layan" style="--dind:${DIND[S.h.dinding]}"><div class="stage" id="stg">${depanMeja(S.h)}<svg class="tn" viewBox="0 0 1000 ${tegak()?60:44}" aria-hidden="true">${tenda(S.h.atap,0,-6,1000,tegak()?20:30,tegak()?18:12)}</svg><div class="tamu" id="tm"><div></div></div><div class="balon" id="bl"></div><div class="meja"></div><div class="isi" id="mj"></div></div><div class="panel" id="pn"></div></div>`;
  datang()}
function kepalaJual(){kepala(B.t.n,()=>{modal(`<h2>Tutup warung dulu?</h2><p>Pelanggan hari ini tidak dilanjutkan nanti, tapi tabunganmu tetap aman.</p><div class="row mid"><button class="btn w" id="ya">Ya, tutup</button><button class="btn g" id="tdk">Lanjut jualan</button></div>`);const i=B.ti;on('#ya',()=>pindah(()=>pilihHari(i)));on('#tdk',tutup)},`<span class="titik" role="img" aria-label="Pelanggan ${B.i+1} dari ${B.q.length}">${B.q.map((_,i)=>`<i class="${i<B.i?'d':i===B.i?'k':''}"></i>`).join('')}</span>`)}
const P=()=>B.q[B.i],OR=()=>ORG[B.org[B.i]];
function wajah(m){const e=$('#tm');if(!e)return;e.firstElementChild.innerHTML=orang(OR().o,m);if(m==='senang')gerak(e,[{transform:'none'},{transform:'translateY(-16px)'},{transform:'none'},{transform:'translateY(-9px)'},{transform:'none'}],{duration:620});if(m==='bingung'){gerak(e,[{transform:'none'},{transform:'rotate(-3deg)'},{transform:'rotate(3deg)'},{transform:'none'}],{duration:420});nanti(()=>{if(B&&$('#tm')&&!B.puas)wajah('biasa')},2600)}}
function kata(t,suara){const e=$('#bl');e.innerHTML=`<p><small>${OR().n}</small>${t}</p><button class="suara" aria-label="Bacakan">🔊</button>`;e.querySelector('button').onclick=()=>baca(t);gerak(e,[{transform:'scale(.92)',opacity:.4},{transform:'none',opacity:1}],{duration:180});if(suara)baca(t)}
const daftar=it=>{const a=it.map(x=>`<b>${x.n} ${NM(x.id).toLowerCase()}</b>`);return a.length<2?a[0]:a.slice(0,-1).join(', ')+' dan '+a[a.length-1]};
function datang(){B.krj={};B.salah=0;B.puas=false;B.coba=0;kepalaJual();$('#mj').innerHTML='';const o=OR(),e=$('#tm');e.className='tamu'+(o.a?' anak':'');wajah('biasa');sfx('bel');
  gerak(e,[{transform:'translateX(-140%)'},{transform:'translateX(6%)',offset:.8},{transform:'none'}],{duration:560,easing:'ease-out'});
  B.pesan=`${o.h} ${pick(['Aku mau beli','Tolong ambilkan','Beli'])} ${daftar(P().it)}, ya.`;kata(B.pesan,true);langAmbil()}
// benar atau salah pada satu langkah; bantuan bertambah jelas setiap kali salah
function langkahBaru(){B.coba=0;B.langkah++}
function salah(k,bantu,pesan){if(B.coba===0&&k)bin(k,false);B.coba++;B.miss++;B.salah++;sfx('no');wajah('bingung');if(pesan)kata(pesan);if(bantu)bantuan(bantu(B.coba>1),B.coba>1);save()}
function benar(k){if(B.coba===0&&k)bin(k,true);save()}

function langAmbil(){PAD=null;langkahBaru();const p=$('#pn');p.className='panel satu';
  p.innerHTML=`<div><div class="per">Ambilkan pesanan ${OR().n}</div><div class="rak">${B.t.brg.map(id=>`<button data-b="${id}" aria-label="${NM(id)} ${rp(HG(id))}">${barang(id)}<span>${NM(id)}</span><span class="hg">${rp(HG(id))}</span></button>`).join('')}</div><div class="aksi"><button class="btn w" id="ks">Kosongkan meja</button><button class="btn g" id="ok">Ini pesanannya!</button></div></div>`;p.scrollTop=0;
  const gbr=()=>{$('#mj').innerHTML=Object.entries(B.krj).flatMap(([id,n])=>Array(n).fill(id)).map(id=>`<button data-r="${id}" aria-label="Kembalikan ${NM(id)}">${barang(id)}</button>`).join('');
    $('#mj').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!$('.rak'))return;sfx('taruh');if(!--B.krj[b.dataset.r])delete B.krj[b.dataset.r];gbr()});
    document.querySelectorAll('.rak button').forEach(b=>{b.querySelector('.jm')?.remove();const n=B.krj[b.dataset.b];if(n)b.insertAdjacentHTML('beforeend',`<span class="jm">${n}</span>`)})};
  document.querySelectorAll('.rak button').forEach(b=>b.onclick=()=>{if(jml(Object.values(B.krj))>=14)return toast('Mejanya sudah penuh.');sfx('ambil');B.krj[b.dataset.b]=(B.krj[b.dataset.b]||0)+1;gbr();gerak($('#mj').lastElementChild,[{transform:'translateY(60px) scale(.5)',opacity:.2},{transform:'none',opacity:1}],{duration:200})});
  on('#ks',()=>{B.krj={};gbr()});
  on('#ok',()=>{const L=[];for(const x of P().it){const d=x.n-(B.krj[x.id]||0);if(d>0)L.push(`${NM(x.id).toLowerCase()} masih kurang ${d}`);if(d<0)L.push(`${NM(x.id).toLowerCase()} kelebihan ${-d}`)}
    for(const id in B.krj)if(!P().it.some(x=>x.id===id))L.push(`aku tidak memesan ${NM(id).toLowerCase()}`);
    if(L.length){const s=L.join(', ');return salah('ambil',null,`${s[0].toUpperCase()+s.slice(1)}. Pesananku ${daftar(P().it)}.`)}
    benar('ambil');sfx('ok');$('#mj').innerHTML=P().it.flatMap(x=>Array(x.n).fill(x.id)).map(id=>`<button disabled>${barang(id)}</button>`).join('');langNota()})}

function langNota(){const p=P(),R=p.it.map(x=>x.n>1?{l:`${x.n} × ${NM(x.id)} <span class="soft">${rp(HG(x.id))}</span>`,a:x.n*HG(x.id),k:'kali',h:z=>bantuKali(x.n,HG(x.id),z)}:{l:`1 × ${NM(x.id)}`,v:HG(x.id)});
  if(p.it.length>1)R.push({l:'Jumlah',a:p.kotor,k:'jumlah',tot:1,h:z=>bantuJumlah(p.it.map(x=>x.n*HG(x.id)),z)});
  if(p.pot){R.push({l:'Potongan harga',v:-p.pot});R.push({l:'Harus dibayar',a:p.total,k:'kurangi',tot:1,h:z=>bantuKurangi(p.kotor,p.pot,z)})}
  if(!R.some(r=>r.a)){kata(`Harganya ${rp(p.total)}, ya? Ini uangnya.`);return langUang()}
  kata(p.pot?`Berapa semuanya? Katanya ada potongan ${rp(p.pot)}.`:'Berapa semuanya?');
  const pn=$('#pn');pn.className='panel';let ri_=-1;
  pn.innerHTML=`<div><div class="per">Isi notanya</div><div class="nota ${R.length>4?'pjg':''}">${R.map((r,i)=>`<div class="${r.tot?'tot':''}"><span class="l">${r.l}</span>${r.a?`<span class="kot" id="k${i}"></span>`:`<span class="val">${r.v<0?'−'+titik(-r.v):titik(r.v)}</span>`}</div>`).join('')}</div><div id="hl"></div></div><div>${tombol('Tulis di nota')}</div>`;pn.scrollTop=0;
  const maju=()=>{do ri_++;while(ri_<R.length&&!R[ri_].a);if(ri_>=R.length){B.busy=true;PAD.kunci=true;return nanti(()=>{B.busy=false;kata(`Totalnya ${rp(p.total)}. Ini uangnya.`);langUang()},700)}
    langkahBaru();$('#hl').innerHTML='';const r=R[ri_],k=$('#k'+ri_);k.classList.add('now');k.scrollIntoView({block:'nearest'});
    pasangPad(t=>k.textContent=t,v=>{if(v===r.a){benar(r.k);sfx('ok');k.classList.remove('now');k.classList.add('ok');maju()}else{salah(r.k,r.h);goyang(k);PAD.inp='';nanti(()=>{if(PAD&&!PAD.inp&&k.classList.contains('now'))k.textContent=''},450)}})};maju()}

const kertas=L=>L.map(n=>`<span class="${kc(n)}">${uang(n)}</span>`).join('');
const mejaUang=()=>$('#mj').innerHTML=P().uang.map(n=>`<span class="uk ${kc(n)}">${uang(n)}</span>`).join('');
function langUang(){sfx('kertas');mejaUang();if(B.h.hit&&P().uang.length>1)langHitung();else langKembali()}
function langHitung(){const p=P(),s=jml(p.uang);langkahBaru();const pn=$('#pn');pn.className='panel';
  pn.innerHTML=`<div><div class="per">Berapa uang dari ${OR().n}?</div><div class="tumpuk">${kertas(p.uang)}</div><span class="kot besar now" id="kb"></span><div id="hl"></div></div><div>${tombol('Hitung!')}</div>`;pn.scrollTop=0;
  const k=$('#kb');pasangPad(t=>k.textContent=t,v=>{if(v===s){benar('uang');sfx('ok');k.classList.add('ok');PAD.kunci=true;nanti(langKembali,650)}else{salah('uang',z=>bantuUang(p.uang,z));goyang(k);PAD.inp='';nanti(()=>{if(PAD&&!PAD.inp)k.textContent=''},450)}})}
function langKembali(){PAD=null;langkahBaru();const p=P(),s=jml(p.uang),bk=s-p.total;let tg=[];const pn=$('#pn');pn.className='panel';
  if(p.cara==='receh')kata(`Ini ${rp(s)}. Uang kecilnya kutambah supaya kembaliannya mudah.`);
  const adaPas=B.ti>0||B.hi>0,adaKurang=B.ti>1;
  pn.innerHTML=`<div><div class="hub"><div>Harga<b>${rp(p.total)}</b></div><div>Uang ${OR().n}<b>${rp(s)}</b></div></div><div class="tangan"><div class="t"><span>Kembalian di tanganmu</span><b id="ts">Rp0</b></div><div class="lembar" id="tl"></div></div><div id="hl"></div></div>
   <div><div class="laci ${B.t.u.length>6?'c4':''}">${B.t.u.map(n=>`<button data-u="${n}" class="${kc(n)}" aria-label="Ambil ${rp(n)}">${uang(n)}</button>`).join('')}</div><div class="aksi">${adaPas?'<button class="btn w" id="ps">Uangnya pas</button>':''}${adaKurang?'<button class="btn w" id="kr">Uangnya kurang</button>':''}<button class="btn g" id="ok">Berikan kembalian</button></div></div>`;pn.scrollTop=0;
  const bantu=z=>p.cara==='receh'?bantuReceh(p.total,p.uang,z):bantuKembali(p.total,s,z);
  const gbr=()=>{$('#ts').textContent=rp(jml(tg));$('#tl').innerHTML=tg.length?tg.map((n,i)=>`<button data-x="${i}" class="${kc(n)}" aria-label="Kembalikan ${rp(n)} ke laci">${uang(n)}</button>`).join(''):'<span class="soft" style="width:auto">Ketuk uang di laci untuk mengambilnya.</span>';document.querySelectorAll('#tl button').forEach(b=>b.onclick=()=>{sfx('taruh');tg.splice(+b.dataset.x,1);gbr()})};gbr();
  document.querySelectorAll('.laci button').forEach(b=>b.onclick=()=>{if(tg.length>=16)return toast('Coba pakai uang yang lebih besar.');sfx('kertas');tg.push(+b.dataset.u);tg.sort((a,b)=>b-a);gbr()});
  const cek=()=>`Coba bandingkan lagi, ya. Harganya ${rp(p.total)}, uangku ${rp(s)}.`;
  const tepat=()=>{if(B.coba===0)catat('tepat')};
  on('#ps',()=>{if(bk!==0)return salah('kembali',null,cek());benar('kembali');lunas()});
  on('#kr',()=>{if(bk>=0)return salah('kembali',null,cek());benar('kembali');sfx('ok');langKurang()});
  on('#ok',()=>{const v=jml(tg);if(bk<0)return salah('kembali',null,cek());if(bk===0){if(!v)return salah('kembali',null,'Uangku sudah pas atau belum, ya? '+cek());return salah('kembali',null,cek())}
    if(!v)return toast('Ambil dulu uang kembaliannya dari laci.');
    if(v===bk){tepat();benar('kembali');return lunas()}
    salah('kembali',bantu,v<bk?'Sepertinya kembaliannya masih kurang.':'Wah, kembaliannya kebanyakan!');goyang($('.tangan'))})}
function langKurang(){const p=P(),s=jml(p.uang);langkahBaru();kata('Oh, uangku kurang? Kurang berapa, ya?');const pn=$('#pn');
  pn.innerHTML=`<div><div class="hub"><div>Harga<b>${rp(p.total)}</b></div><div>Uang ${OR().n}<b>${rp(s)}</b></div></div><div class="per" style="margin-top:12px;text-align:center">Kurangnya berapa?</div><span class="kot besar now" id="kb"></span><div id="hl"></div></div><div>${tombol('Beri tahu')}</div>`;pn.scrollTop=0;
  const k=$('#kb');pasangPad(t=>k.textContent=t,v=>{if(v===p.kurang){benar('kembali');PAD.kunci=true;k.classList.add('ok');p.uang=[...p.uang,...pecah(p.kurang)];sfx('kertas');mejaUang();kata('Ini tambahannya. Sekarang pas!');nanti(lunas,1100)}
    else{salah('kembali',z=>z?`${garisMaju(s,p.total,true)}<p>Jumlahkan lompatannya: ${loncat(s,p.total).map(x=>titik(x[1]-x[0])).join(' + ')} = <b>${rp(p.kurang)}</b>.</p>`:`${garisMaju(s,p.total,false)}<p>Hitung maju dari ${rp(s)} sampai ${rp(p.total)}.</p>`);goyang(k);PAD.inp='';nanti(()=>{if(PAD&&!PAD.inp)k.textContent=''},450)}})}
function lunas(){PAD=null;const p=P(),s=jml(p.uang),bk=s-p.total,id=B.org[B.i],o=OR(),u=B.salah?500:1000;B.puas=true;sfx('laci');wajah('senang');
  if(!S.org[id])B.baru.push(id);S.org[id]=(S.org[id]||0)+1;B.jual+=p.total;B.untung+=u;stat().layan++;catat('layan');tabung(u);save();
  kata(pick(['Terima kasih! Aku pasti datang lagi.','Mantap! Kasirnya teliti sekali.','Pas! Terima kasih, ya.','Hebat hitungannya! Sampai jumpa.']));$('#mj').innerHTML='';
  const akhir=B.i+1>=B.q.length,pn=$('#pn');pn.className='panel satu';
  pn.innerHTML=`<div class="lunas"><h2>${B.salah?'Lunas!':'Lunas, tanpa salah!'}</h2><div class="nota" style="margin:12px 0;text-align:left"><div><span class="l">Harga</span><span class="val">${rp(p.total)}</span></div><div><span class="l">Uang ${o.n}</span><span class="val">${rp(s)}</span></div><div class="tot"><span class="l">Kembalian</span><span class="val">${bk?rp(bk):'Pas'}</span></div></div><p><b>🐷 Untung ${rp(u)} masuk tabungan</b>${S.org[id]===3?`<br>${o.n} sekarang jadi langgananmu! ❤️`:''}</p><div class="aksi"><button class="btn g" id="nx">${akhir?'Tutup warung':'Pelanggan berikutnya'}</button></div></div>`;pn.scrollTop=0;
  on('#nx',()=>{if(akhir)return rekap();const e=$('#tm');gerak(e,[{transform:'none'},{transform:'translateX(-150%)'}],{duration:260});$('#nx').disabled=true;nanti(()=>{B.i++;datang()},250)})}
function rekap(){const o=B,r=o.miss/o.langkah,s=o.miss<=1||r<=.1?3:r<=.35?2:1,k=o.ti+'-'+o.hi,awal=!S.lv[k],bonus=s*1000+(awal?2000:0),bukaSblm=o.ti<5&&tokoBuka(o.ti+1);S.lv[k]=Math.max(S.lv[k]||0,s);const bukaBaru=o.ti<5&&!bukaSblm&&tokoBuka(o.ti+1);
  catat('tutup');catat('bintang',s);tabung(bonus);save();sfx('menang');mood('tutup');confetti();
  const lanjut=()=>{const nx=o.hi<4;modal(`<div class="stars" aria-label="${s} dari 3 bintang">${bint(s)}</div><h2>${o.t.n} tutup, dagangan laris!</h2><p>${s===3?'Hitunganmu teliti sekali. Luar biasa!':s===2?'Bagus! Main lagi untuk mendapat 3 bintang.':'Kamu pantang menyerah. Main lagi untuk menambah bintang!'}</p>
   <div class="hasil"><div>Uang belanja hari ini<b>${rp(o.jual)}</b></div><div>Masuk tabunganmu<b>${rp(o.untung+bonus)}</b></div></div>
   ${o.baru.length?`<p style="margin-top:10px"><b>Kenalan baru</b></p><div class="baru">${o.baru.map(i=>`<div>${orang(ORG[i].o,'senang')}${ORG[i].n}</div>`).join('')}</div>`:''}${bukaBaru?`<p style="margin-top:8px"><b>🔓 ${TOKO[o.ti+1].n} sekarang terbuka!</b></p>`:''}
   <div class="row mid"><button class="btn w" id="ul">Ulangi</button><button class="btn g" id="nx">${nx?'Hari berikutnya':'Pilih toko'}</button><button class="btn b" id="pl">Pulang</button></div>`);on('#ul',o.ulang);on('#pl',()=>pindah(beranda));on('#nx',()=>pindah(nx?()=>jual(o.ti,o.hi+1):pilihToko))};
  if(awal&&S.st.length<48)peti(true,lanjut,'Hadiah hari pertama lulus!');else lanjut()}

// ---------- kasir kilat ----------
const levelKini=()=>{let l=0;TOKO.forEach((_,i)=>{if(tokoBuka(i))l=i});return Math.min(l,3)};
function soalKilat(){const l=levelKini(),m=[10000,20000,50000,100000][l],st=l?500:1000,b=pick(PECAH.filter(p=>p<=m&&p>=5000)),t=ri(1,b/st-1)*st,a=b-t,L=new Set([a]);
  for(const d of shuffle([1000,-1000,...(l?[500,-500,2000,-2000]:[2000,-2000]),...(b>10000?[10000,-10000]:[3000,-3000])]))if(L.size<4&&a+d>0&&a+d<b)L.add(a+d);let x=st;while(L.size<4){if(x<b||b<=4*st)L.add(x);x+=st}return {b,t,a,op:[...L].sort((x,y)=>x-y)}}
function mulaiKilat(){modal(`<div class="pic">${uang(10000)}</div><h2>⚡ Kasir Kilat</h2><p>Pilih kembalian yang tepat sebanyak mungkin dalam 60 detik. Salah juga tidak apa-apa.</p><p class="soft">Rekormu: ${S.best} kembalian tepat</p><div class="row mid"><button class="btn w" id="x">Nanti</button><button class="btn" id="go">Mulai!</button></div>`);on('#x',tutup);on('#go',()=>pindah(kilat))}
function kilat(){mood('malam');let n=0,kunci=false,sisa=60,last=performance.now(),q,lama=-1;const g=GEN;kepala('Kasir Kilat',()=>pindah(beranda));
  app.innerHTML=`<div class="layan" style="--dind:${DIND[S.h.dinding]}"><div class="stage">${depanMeja(S.h)}<svg class="tn" viewBox="0 0 1000 44" aria-hidden="true">${tenda(S.h.atap,0,-6,1000,30,12)}</svg><div class="tamu" id="tm"><div></div></div><div class="balon" id="bl" style="top:32%"></div><div class="waktu"><span id="wk"></span><div><i id="wb"></i></div></div><div class="meja"></div><div class="isi" id="mj"></div></div><div class="panel satu" id="pn"></div></div>`;
  const soal=()=>{q=soalKilat();kunci=false;let i;do i=ri(0,ORG.length-1);while(i===lama);lama=i;const o=ORG[i];$('#tm').className='tamu'+(o.a?' anak':'');$('#tm').firstElementChild.innerHTML=orang(o.o);$('#bl').innerHTML=`<p>Belanjaku <b>${rp(q.t)}</b>, uangku <b>${rp(q.b)}</b>.</p>`;$('#mj').innerHTML=`<span class="uk">${uang(q.b)}</span>`;
    $('#pn').innerHTML=`<div><div class="per" style="text-align:center">Kembaliannya berapa?</div><div class="opsi">${q.op.map(v=>`<button data-v="${v}">${rp(v)}</button>`).join('')}</div></div>`;
    document.querySelectorAll('.opsi button').forEach(b=>b.onclick=()=>{if(kunci)return;kunci=true;const ok=+b.dataset.v===q.a;bin('kembali',ok);b.classList.add(ok?'ok':'bad');$('#tm').firstElementChild.innerHTML=orang(o.o,ok?'senang':'bingung');if(ok){n++;sfx('koin')}else{sfx('no');document.querySelector(`.opsi [data-v="${q.a}"]`).classList.add('ok')}setTimeout(()=>{if(g===GEN&&sisa>0)soal()},ok?420:1700)})};
  soal();const iv=setInterval(()=>{if(g!==GEN)return clearInterval(iv);const t=performance.now();if(!document.hidden&&$('#modal').hidden)sisa-=Math.min(.5,(t-last)/1000);last=t;$('#wk').textContent=`${Math.max(0,Math.ceil(sisa))} detik · ${n} tepat`;$('#wb').style.width=Math.max(0,sisa/.6)+'%';
    if(sisa<=0){clearInterval(iv);kunci=true;const rek=n>S.best;S.best=Math.max(S.best,n);const u=Math.min(6000,n*500);tabung(u);catat('kilat');save();sfx('menang');mood('tutup');if(rek)confetti();
      modal(`<div class="pic">${jagaSvg()}</div><h2>${n} kembalian tepat!</h2><p>${rek?'Rekor baru! 🎉':`Rekormu masih ${S.best}. Ayo coba lagi!`}</p><p><b>🐷 +${rp(u)}</b></p><div class="row mid"><button class="btn w" id="x">Pulang</button><button class="btn" id="go">Main lagi</button></div>`);on('#x',()=>pindah(beranda));on('#go',()=>pindah(kilat))}},100)}

// ---------- pecah celengan ----------
function celengan(){mood('mainan');let r=0,u=0,coba=0;const l=levelKini(),N=5;
  const isi=()=>{const D=[[1000,2000,5000],[500,1000,2000,5000],[500,1000,2000,5000,10000],[500,1000,2000,5000,10000,20000]][l],n=Math.min(8,3+r+(l>1?1:0));let a;do a=[...Array(n)].map(()=>pick(D));while(jml(a)>=150000||jml(a)%1000&&a.length<3||new Set(a).size<2);return shuffle(a)};
  const ronde=()=>{coba=0;PAD=null;kepala('Pecah Celengan',()=>pindah(beranda),`<span class="titik" role="img" aria-label="Celengan ${r+1} dari ${N}">${[...Array(N)].map((_,i)=>`<i class="${i<r?'d':i===r?'k':''}"></i>`).join('')}</span>`);
    app.innerHTML=`<div class="page" style="display:grid;place-items:center;text-align:center"><div><h2>Celengan ke-${r+1}</h2><p class="soft">Ketuk celengannya untuk melihat isinya!</p><button class="babi" id="bb" style="display:block;margin-top:14px" aria-label="Pecahkan celengan">${babi()}</button></div></div>`;
    $('#bb').onclick=()=>{sfx('peti');gerak($('#bb'),[{transform:'none'},{transform:'rotate(-12deg)'},{transform:'rotate(12deg) scale(1.1)'},{transform:'scale(1.35)',opacity:0}],{duration:420});nanti(hitung,400)}};
  const hitung=()=>{const a=isi(),s=jml(a);app.innerHTML=`<div class="layan"><div class="panel" id="pn" style="flex:1"><div><div class="per" style="text-align:center">Berapa isi celengannya?</div><div class="tumpuk">${a.map(n=>`<span class="${kc(n)}" style="transform:rotate(${ri(-5,5)}deg)">${uang(n)}</span>`).join('')}</div><span class="kot besar now" id="kb"></span><div id="hl"></div></div><div>${tombol('Hitung!')}</div></div></div>`;
    const k=$('#kb');pasangPad(t=>k.textContent=t,v=>{if(v===s){if(!coba)bin('uang',true);const d=coba?300:800;u+=d;tabung(d);sfx('koin');k.classList.add('ok');PAD.kunci=true;save();nanti(()=>{r++;r<N?ronde():selesai()},900)}
      else{if(!coba)bin('uang',false);coba++;sfx('no');goyang(k);bantuan(bantuUang(a,coba>1),coba>1);PAD.inp='';save();nanti(()=>{if(PAD&&!PAD.inp)k.textContent=''},450)}})};
  const selesai=()=>{catat('pecah');save();sfx('menang');mood('tutup');confetti();modal(`<div class="pic">${babi()}</div><h2>Lima celengan terhitung!</h2><p><b>🐷 +${rp(u)} masuk tabungan</b></p><div class="row mid"><button class="btn w" id="x">Pulang</button><button class="btn" id="go">Main lagi</button></div>`);on('#x',()=>pindah(beranda));on('#go',()=>pindah(celengan))};
  ronde()}

// ---------- misi, stiker, koleksi ----------
function halMisi(){mood('buka');const h=misi(),semua=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',()=>pindah(beranda));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk mendapat satu stiker gratis.</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil Rp2.000</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:18px 0"><button class="btn" id="pt" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Stiker hari ini sudah diambil':'🎁 Ambil stiker misi'}</button></div>
  <h3>Cap juragan</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu medali. Capmu tidak pernah hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?'⭐':''}</span>`).join('')}<span class="${isi===5?'on':''}">${MEDALI[Math.min(5,Math.max(0,isi===5?S.cap/5-1:Math.floor(S.cap/5)))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;tabung(2000);sfx('koin');save();halMisi()});
  on('#pt',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();peti(true,()=>{halMisi();if(md){confetti();modal(`<div style="font-size:110px;line-height:1.2">${MEDALI[S.cap/5-1]}</div><h2>Medali baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn g" id="x">Hore!</button></div>`);on('#x',tutup)}},'Misi hari ini selesai!')})}
const KARDUS=`<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M20 62L100 40L180 62V146L100 172L20 146Z" fill="#d9a86a"/><path d="M100 86L180 62V146L100 172Z" fill="#b98548"/><path d="M20 62L100 86L180 62L100 40Z" fill="#8c5a2b"/><path d="M20 62L4 38L84 18L100 40Z" fill="#ebc48c"/><path d="M180 62L196 38L116 18L100 40Z" fill="#d9a86a"/><g transform="translate(38 98) rotate(8) scale(.44)">${BRG.lolipop()}</g></svg>`;
const SEMUA=TOKO.flatMap((t,i)=>t.brg.map(id=>({id,i})));
function peti(gratis,sesudah,judul='Paket stiker datang!'){const sisa=SEMUA.filter(s=>!S.st.includes(s.id));
  if(!sisa.length){if(gratis){tabung(5000);save();toast('Semua stiker sudah lengkap! Kamu mendapat Rp5.000.')}return sesudah()}
  if(!gratis){if(S.tab<HSTIK)return toast(`Menabung ${rp(HSTIK-S.tab)} lagi untuk membeli stiker.`);tabung(-HSTIK)}
  const s=pick(sisa);S.st.push(s.id);const penuh=TOKO[s.i].brg.every(id=>S.st.includes(id));if(penuh)tabung(5000);save();
  modal(`<h2>${judul}</h2><p>Ketuk kardusnya!</p><button id="bp" class="pic" style="display:block;margin-top:14px" aria-label="Buka kardus stiker">${KARDUS}</button>`);
  $('#bp').onclick=()=>{sfx('peti');$('#bp').disabled=true;gerak($('#bp'),[{transform:'none'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'scale(1.15)'}],{duration:480});setTimeout(()=>{confetti();modal(`<div class="pic stk" style="background:none!important;width:min(230px,50vw)">${barang(s.id,true)}</div><h2>${HARGA[s.id][2]}</h2><p class="soft">Stiker ${NM(s.id).toLowerCase()} dari ${TOKO[s.i].n}</p>${penuh?'<p><b>Satu halaman lengkap! 🐷 +Rp5.000</b></p>':''}<div class="row mid"><button class="btn g" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();sesudah()})},500)}}
function koleksi(tab){mood('buka');kepala('Koleksi',()=>pindah(beranda));const kenal=Object.keys(S.org).length;
  const isi={stiker:()=>`<div class="row" style="margin-bottom:12px"><button class="btn y" id="bl2" ${S.tab<HSTIK||S.st.length>=48?'disabled':''}>🎁 Beli stiker (${rp(HSTIK)})</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${TOKO.map(t=>`<h3>${t.n} (${t.brg.filter(id=>S.st.includes(id)).length} dari 8)</h3><div class="alb s8" style="--w:${shade(t.w,.72)}">${t.brg.map(id=>S.st.includes(id)?`<div class="stk">${barang(id,true)}${HARGA[id][2]}</div>`:`<div class="no">${barang(id)}Belum ada</div>`).join('')}</div>`).join('')}`,
   orang:()=>`<p class="soft">Pelanggan yang sudah berbelanja 3 kali menjadi langganan. Ada juga pelanggan ajaib yang jarang datang!</p><div class="alb s6" style="margin-top:12px">${ORG.map((o,i)=>S.org[i]?`<button data-o="${i}">${orang(o.o,S.org[i]>2?'senang':'biasa')}${o.n}<small>${S.org[i]>2?'❤️ Langganan':`${S.org[i]} kali datang`}</small></button>`:`<div class="no">${orang(o.o)}${o.z?'Pelanggan ajaib':'Belum kenal'}</div>`).join('')}</div>`,
   medali:()=>`<p class="soft">Satu medali untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb s6" style="margin-top:12px">${MEDALI.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['orang',`Pelanggan ${kenal}/${ORG.length}`],['medali',`Medali ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-t]',b=>koleksi(b.dataset.t));on('#bl2',()=>peti(false,()=>koleksi('stiker')));
  on('[data-o]',b=>{const o=ORG[b.dataset.o];modal(`<div class="pic">${orang(o.o,'senang')}</div><h2>${o.n}</h2><p>${o.c}</p><p class="soft">Sudah ${S.org[b.dataset.o]} kali berbelanja di warungmu.</p><div class="row mid"><button class="btn g" id="x">Tutup</button></div>`);on('#x',tutup)})}
function hias(t){mood('buka');kepala('Hias Warung',()=>pindah(beranda));const K=HIASAN[t],pk=i=>i===0||S.punya[K.k+i];
  app.innerHTML=`<div class="hias"><div class="lihat">${warung(S.h,aman(S.nama),jagaSvg()).replace('YMid slice','YMin slice')}</div><div class="atur"><div class="tabs">${HIASAN.map((h,i)=>`<button data-t="${i}" class="${i===t?'on':''}">${h.n}</button>`).join('')}</div><div class="pilihan">${K.it.map(([n,h],i)=>`<button data-i="${i}" class="${S.h[K.k]===i?'on':''}">${n}<small>${S.h[K.k]===i?'✅ Dipasang':pk(i)?'Sudah punya':'🐷 '+rp(h)}</small></button>`).join('')}</div></div></div>`;
  on('[data-t]',b=>hias(+b.dataset.t));on('[data-i]',b=>{const i=+b.dataset.i,[n,h]=K.it[i];if(pk(i)){S.h[K.k]=i;save();return hias(t)}
    if(S.tab<h)return toast(`Tabunganmu ${rp(S.tab)}. Menabung ${rp(h-S.tab)} lagi, ya!`);
    modal(`<h2>Beli ${n.toLowerCase()}?</h2><div class="hasil"><div>Tabunganmu<b>${rp(S.tab)}</b></div><div>Harganya<b>${rp(h)}</b></div></div><p style="margin-top:12px"><b>Sisa tabunganmu nanti ${rp(S.tab-h)}.</b></p><div class="row mid"><button class="btn w" id="x">Nanti saja</button><button class="btn g" id="bl3">Beli</button></div>`);on('#x',tutup);on('#bl3',()=>{tabung(-h);S.punya[K.k+i]=1;S.h[K.k]=i;save();tutup();sfx('laci');hias(t);confetti()})})}

// ---------- buku kasir ----------
let ct=null;
function buku(t){mood('buka');kepala('Buku Kasir',()=>pindah(beranda));const U=[500,1000,2000,5000,10000,20000,50000,100000];
  const acak=()=>ct=t==='kali'?{n:ri(2,5),h:pick([1500,2500,3500,4500,6500,3000,4000])}:t==='jumlah'?{a:[...Array(3)].map(()=>ri(2,17)*500)}:(()=>{const b=pick([5000,10000,20000,50000]);return {b,a:ri(b/1000,b/500-1)*500-(b>20000?ri(0,30)*500:0)}})();
  const demo=()=>{let h;if(t==='kembali')h=`<div class="q">Harga ${rp(ct.a)}, uangnya ${rp(ct.b)}</div>${bantuKembali(ct.a,ct.b,true).replace('Ambil uang sebanyak itu.','Itulah kembaliannya.')}`;else if(t==='kali')h=`<div class="q">${ct.n} × ${titik(ct.h)}</div>${bantuKali(ct.n,ct.h,true)}`;else h=`<div class="q">${ct.a.map(titik).join(' + ')}</div>${bantuJumlah(ct.a,true)}`;
    $('#dm').innerHTML=`<div class="demo">${h}</div><div class="row" style="margin-top:14px"><button class="btn b" id="ln">Contoh lain</button><button class="btn w" id="bc">🔊 Bacakan</button></div>`;on('#ln',()=>{acak();demo()});on('#bc',()=>baca(h.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<\/(div|p)>/g,'. ')))};
  const P={uang:`<p class="soft">Ketuk uangnya untuk mendengar namanya. Ini uang mainan. Warnanya mirip uang rupiah asli, gambarnya berbeda.</p><div class="kenal" style="margin-top:12px">${U.map(n=>`<button data-u="${n}" class="${kc(n)}">${uang(n)}${rp(n)}</button>`).join('')}</div><h3>Tukar uang</h3><div class="misi" style="margin-top:8px">${[[1000,2],[5000,5],[10000,2],[20000,2]].map(([a,b])=>{const k={1000:500,5000:1000,10000:5000,20000:10000}[a];return `<div><div class="tx">${rp(a)} sama dengan ${b} buah ${rp(k)}</div><div class="lembar" style="flex:1.6;justify-content:flex-end;margin:0">${kertas([a])}<b style="width:auto">=</b>${kertas(Array(b).fill(k))}</div></div>`}).join('')}</div>`,
   kembali:'<p class="soft">Kasir hebat menghitung maju. Mulai dari harga, lompat ke bilangan bulat, sampai ke uang pembeli.</p>',kali:'<p class="soft">Pecah harganya menjadi ribuan dan ratusan, kalikan satu per satu, lalu jumlahkan.</p>',jumlah:'<p class="soft">Jumlahkan dua harga dulu. Hasilnya ditambah harga berikutnya.</p>'}[t];
  app.innerHTML=`<div class="page"><div class="tabs">${[['uang','Kenali uang'],['kembali','Menghitung kembalian'],['kali','Mengalikan harga'],['jumlah','Menjumlahkan harga']].map(([k,n])=>`<button data-t="${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>${P}<div id="dm" style="margin-top:12px"></div></div>`;
  if(t!=='uang'){acak();demo()}on('[data-t]',b=>buku(b.dataset.t));on('[data-u]',b=>baca(rp(+b.dataset.u)))}

// ---------- aku dan orang tua ----------
const pilihJaga=()=>`<div class="pilih">${PENJAGA.map(([n],i)=>`<button data-h="${i}" class="${i===S.jaga?'on':''}">${jagaSvg('biasa',i)}${n}</button>`).join('')}</div><div class="warna">${BAJU.map((c,i)=>`<button data-c="${i}" class="${i===S.baju?'on':''}" style="background:${c}" aria-label="Warna baju ${i+1}"></button>`).join('')}</div><label class="lbl mid" style="margin-top:16px;flex-wrap:wrap;gap:4px 12px">Nama warungmu<input type="text" id="nm" maxlength="18" value="${aman(S.nama)}" autocomplete="off"></label>`;
const ikatJaga=f=>{$('#nm').oninput=e=>{S.nama=e.target.value.trim()||'Warung Ceria';save()};on('[data-h]',b=>{S.jaga=+b.dataset.h;save();f()});on('[data-c]',b=>{S.baju=+b.dataset.c;save();f()})};
function aku(){kepala('Aku',()=>pindah(beranda));app.innerHTML=`<div class="page"><h2>Penjaga warung</h2>${pilihJaga()}<div class="row mid" style="margin-top:26px"><button class="btn b" id="ot">Halaman orang tua</button></div></div>`;ikatJaga(aku);on('#ot',()=>pindah(ortu))}
function awal(){modal(`<h2>Selamat datang, juragan!</h2><p>Layani pelanggan, hitung belanjaannya, dan beri kembalian yang tepat.</p>${pilihJaga()}<div class="row mid"><button class="btn" id="go">Mulai!</button></div>`);ikatJaga(awal);on('#go',()=>{S.baru=false;save();pindah(beranda)})}
function ortu(){kepala('Halaman Orang Tua',()=>pindah(aku));const h=stat(),tot=Object.values(S.hist).reduce((s,x)=>({ok:s.ok+x.ok,no:s.no+x.no,layan:s.layan+x.layan}),{ok:0,no:0,layan:0}),pr=(a,b)=>a+b?Math.round(100*a/(a+b))+'%':'–';
  const N={ambil:'Membaca pesanan dan mengambil barang',kali:'Mengalikan harga',jumlah:'Menjumlahkan harga',kurangi:'Mengurangi potongan harga',uang:'Menghitung jumlah uang',kembali:'Menghitung uang kembalian'};
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${h.layan}</b>pelanggan hari ini</div><div><b>${pr(h.ok,h.no)}</b>ketepatan hari ini</div><div><b>${tot.layan}</b>pelanggan sejak awal</div><div><b>${jml(TOKO.map((_,i)=>bintangToko(i)))}/90</b>bintang terkumpul</div></div>
  <h3>Kemampuan</h3><p class="soft">Yang dihitung adalah percobaan pertama, sebelum bantuan muncul. Latihan terbaru lebih berpengaruh.</p><div class="misi" style="margin-top:8px">${Object.entries(N).map(([k,n])=>{const v=S.sk[k];return `<div><div class="tx">${n}<div class="bar"><i style="width:${v?100*v[0]/(v[0]+v[1]):0}%"></i></div></div><b>${v?pr(...v):'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>x.ok+x.no).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.layan} pelanggan, ketepatan ${pr(x.ok,x.no)}</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Catatan</h3><p class="soft">Harga di permainan ini dibulatkan supaya nyaman dihitung, jadi bisa berbeda dari harga di toko sungguhan. Coba ajak anak membayar dan memeriksa kembalian saat belanja bersama.</p>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn b s" id="bk2">${S.buka?'Kunci kembali toko sesuai urutan':'Buka semua toko dan hari'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua toko terbuka.':'Toko mengikuti urutan lagi.')});
  on('#rs',()=>{modal(`<h2>Hapus semua kemajuan?</h2><p>Tabungan, stiker, hiasan, dan catatan belajar di permainan ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if(layar===beranda&&$('#modal').hidden)beranda()}},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
layar=beranda;beranda();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
