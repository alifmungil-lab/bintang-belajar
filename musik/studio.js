// Kerangka aplikasi: penyimpanan, rumah studio, misi, koleksi, penariku, halaman orang tua.
const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-musik-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
let S={not:0,ir:{},tari:{},lagu:[],susun:[],piano:{},tel:0,st:[],hist:{},har:null,cap:0,aku:{s:'kucing',w:0,b:0,t:0},buka:false,baru:true,tahuIrama:false,tahuTari:false,alat:'piano'};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},BERES=null;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;const b=BERES;BERES=null;if(b)b();if(JEDA_MAIN)jeda(false);tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2800)}
function confetti(){if(TENANG)return;const e=['🎵','🎶','⭐','🎉','🌟'];for(let i=0;i<24;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const aman=s=>String(s).replace(/[<>&"]/g,'');
const bint=(n,k=3)=>`<span class="bt" aria-label="${n} dari ${k} bintang"><b>${'★'.repeat(n)}</b>${'★'.repeat(k-n)}</span>`;
const aku=(o={})=>tokoh({s:S.aku.s,c:BULU[S.aku.w]||undefined,b:BAJU[S.aku.b],t:KOSTUM[S.aku.t][0],...o});

// ---------- kemajuan ----------
const irB=(k,t)=>S.ir[k+'-'+t]||0;
const totBintang=()=>Object.values(S.ir).reduce((a,b)=>a+b,0)+Object.values(S.piano).reduce((a,b)=>a+b,0)+Object.values(S.tari).reduce((a,b)=>a+Math.min(3,b),0);
const pernah=i=>TEMPAT[i].l.some(k=>[0,1,2].some(t=>irB(k,t)));
const buka=i=>S.buka||i===0||pernah(i-1);
const stat=()=>S.hist[hari()]=S.hist[hari()]||{irama:0,tari:0,lagu:0,piano:0,telinga:0};
const temanBand=()=>STIK.filter(q=>q.o&&S.st.includes(q.id));
const PEMAINBAND=[{s:'beruang',b:'#1c8fa8',a:'gitar'},{s:'kelinci',b:'#ffb81f',a:'tamborin'},{s:'katak',b:'#5b4bb5',a:'gendang'},{s:'ayam',b:'#24a36b',a:'terompet'}];
// n anggota band: stiker hewan milik anak dulu, sisanya band bawaan
function band(n){const m=acak(temanBand()).slice(0,n).map(q=>q.o),g=['tekuk','jalan','samping','tumit'];return [...m,...PEMAINBAND].slice(0,n).map((o,i)=>({...o,g:o.a?g[i%4]+',ayun':o.g}))}

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){const n=bibit(d);S.har={d,ids:[['irama','pas'][n%2],['tari','susun','tebak'][(n>>>2)%3],['lagu','piano','telinga'][(n>>>4)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);save();if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala ----------
function kepala(judul,back,o={}){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1>${o.x||''}<span class="pill" aria-label="Not musik">🎵 <span id="kn">${S.not}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🔊':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=()=>o.main?o.main():setMusik()}
function beri(n){S.not+=n;const k=$('#kn');if(k)k.textContent=S.not;save()}
function setMusik(){const isi=()=>{modal(`<h2>Musik latar</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label><p class="soft">Lagu di panggung dan lantai tari tetap berbunyi walau musik latar dimatikan.</p><div class="row mid"><button class="btn g" id="tt">Selesai</button></div>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🔊':'🔇'})};isi()}

// ---------- rumah studio ----------
const RUANG=[
 {k:'ir',n:'Panggung Irama',d:'Pukul pad mengikuti lagu',f:()=>pilihPanggung()},
 {k:'tr',n:'Lantai Tari',d:'Bergerak dan susun tarian',f:()=>halTari()},
 {k:'lg',n:'Bengkel Lagu',d:'Buat lagumu sendiri',f:()=>halLagu()},
 {k:'pn',n:'Piano Angka',d:'Main lagu dengan not angka',f:()=>halPiano()},
 {k:'tl',n:'Telinga Tajam',d:'Tebak bunyi dan irama',f:()=>telinga()}];
const PROP={
 ir:()=>`<svg class="pp" viewBox="0 0 440 620" preserveAspectRatio="xMidYMax slice"><path d="M0 0H440V500H0Z" fill="#8f1f3a"/><path d="M110 0L20 500H200L150 0ZM330 0L420 500H240L290 0Z" fill="#ffd98a" opacity=".22"/><path d="M0 0H92Q84 260 34 500H0ZM440 0H348Q356 260 406 500H440Z" fill="#e0394f"/><path d="M30 0Q32 260 8 500M62 0Q60 260 22 500M410 0Q408 260 432 500M378 0Q380 260 418 500" stroke="#b7253c" stroke-width="7" fill="none"/>${[0,1,2,3,4].map(i=>`<path d="M${i*88} 0H${i*88+88}V22Q${i*88+44} 74 ${i*88} 22Z" fill="${i%2?'#e0394f':'#c92c43'}"/>`).join('')}${[70,145,220,295,370].map((x,i)=>`<circle cx="${x}" cy="${190+Math.abs(i-2)*-12}" r="9" fill="${['#ffd23f','#5fd6e8','#ff9db0','#8be07a','#ffd23f'][i]}"/>`).join('')}<path d="M0 500H440V620H0Z" fill="#d98f4e"/><path d="M0 500H440V512H0Z" fill="#ffd23f"/><path d="M90 512L20 620M178 512L150 620M262 512L290 620M350 512L420 620" stroke="#b97036" stroke-width="4"/>${[8,362].map(x=>`<g transform="translate(${x} 380)"><rect width="70" height="124" rx="9" fill="#2b1b33"/><circle cx="35" cy="34" r="18" fill="#6a4a78"/><circle cx="35" cy="87" r="26" fill="#6a4a78"/><circle cx="35" cy="87" r="10" fill="#ffd23f"/></g>`).join('')}</svg>`,
 tr:()=>`<svg class="pp" viewBox="0 0 300 220" preserveAspectRatio="xMidYMax slice"><path d="M0 176H300V220H0Z" fill="#0e6c80"/>${[0,1,2,3,4,5].map(i=>`<path d="M${i*50+(i%2?0:0)} 176H${i*50+25}L${i*62-30+25} 220H${i*62-30-6}Z" fill="#fff" opacity=".22"/>`).join('')}<path d="M232 0V26" stroke="#2b1b33" stroke-width="3"/><circle cx="232" cy="50" r="26" fill="#d9f4f8"/><path d="M206 50H258M210 38H254M210 62H254M232 24V76M220 26Q210 50 220 74M244 26Q254 50 244 74" stroke="#5aa9b8" stroke-width="2" fill="none"/><path d="M190 96L176 110M276 90L288 106M232 92V110" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`,
 lg:()=>`<svg class="pp" viewBox="0 0 300 220" preserveAspectRatio="xMidYMax slice"><path d="M0 190H300V220H0Z" fill="#c07a00"/><rect x="150" y="60" width="120" height="78" rx="8" fill="#2b1b33"/>${[0,1,2,3].map(r=>[0,1,2,3,4,5].map(c=>`<rect x="${159+c*17.5}" y="${70+r*15}" width="14" height="11" rx="3" fill="${(r*2+c*3)%5<2?['#ff6f91','#ffd23f','#5fd6e8','#8be07a'][r]:'#59406a'}"/>`).join('')).join('')}<path d="M202 138H218V152H202Z" fill="#2b1b33"/><rect x="126" y="150" width="166" height="12" rx="5" fill="#8a4a1c"/><path d="M138 162H150V200H138ZM268 162H280V200H268Z" fill="#6d3714"/></svg>`,
 pn:()=>`<svg class="pp" viewBox="0 0 300 220" preserveAspectRatio="xMidYMax slice"><path d="M0 190H300V220H0Z" fill="#266b3a"/><path d="M130 66H290V196H130Z" fill="#2b1b33"/><path d="M120 112H296V128H120Z" fill="#4a3357"/><rect x="124" y="128" width="168" height="22" fill="#fff"/>${[...Array(11)].map((_,i)=>`<path d="M${139+i*14} 128V150" stroke="#b8adc0" stroke-width="1.5"/>${[2,6,9].includes(i)?'':`<rect x="${134.500+i*14}" y="128" width="9" height="13" fill="#2b1b33"/>`}`).join('')}<path d="M178 78H242V106H178Z" fill="#fff"/><path d="M186 86H234M186 94H226" stroke="#e8364a" stroke-width="3"/></svg>`,
 tl:()=>`<svg class="pp" viewBox="0 0 300 220" preserveAspectRatio="xMidYMax slice"><path d="M0 190H300V220H0Z" fill="#4a3a96"/><path d="M180 196V150H280V196Z" fill="#8a4a1c"/><path d="M172 142H288V154H172Z" fill="#a85f28"/><g transform="translate(0 34)"><path d="M226 108Q222 96 196 78" stroke="#c98a12" stroke-width="9" fill="none"/><path d="M206 96Q150 96 138 46Q190 26 222 62Z" fill="#ffd23f"/><ellipse cx="164" cy="50" rx="13" ry="34" transform="rotate(52 160 46)" fill="#c98a12"/></g></svg>`};
const ISI_RUANG=()=>({ir:`<div class="orang">${tokoh({...band(1)[0]})}${aku({a:'drum',g:'tekuk,ayun'})}${tokoh({...PEMAINBAND[1],g:'jalan,ayun',f:1})}</div>`,tr:`<div class="orang ki">${tokoh({s:'rubah',b:'#ffb81f',g:'tumit,rentang'})}</div>`,lg:`<div class="orang ki">${tokoh({s:'panda',b:'#e8364a',t:'headphone',g:'diam,ayun'})}</div>`,pn:`<div class="orang ki">${tokoh({s:'penguin',b:'#ffb81f',g:'diam,ayun'})}</div>`,tl:`<div class="orang ki">${tokoh({s:'gajah',b:'#ff6f91',g:'tekuk,pinggang'})}</div>`});
function rumah(){mood('t2');kepala('Studio Musik Cilik');const amb=siapAmbil(),I=ISI_RUANG();
  app.innerHTML=`<div class="rumah"><div class="lantai">${RUANG.map((r,i)=>`<button class="ruang r-${r.k}" data-i="${i}">${PROP[r.k]()}${I[r.k]}<span class="plat"><b>${r.n}</b><small>${r.d}</small></span></button>`).join('')}</div></div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="kl"><i>📔</i>Koleksi${S.not>=20&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="ak"><i>👕</i>Penariku</button></nav>`;
  on('.ruang',b=>pindah(RUANG[+b.dataset.i].f));on('#ms',()=>pindah(halMisi));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#ak',()=>pindah(rias))}
const JD='<svg viewBox="0 0 24 24" style="width:22px"><rect x="4" y="3" width="6" height="18" rx="2" fill="#2b1b33"/><rect x="14" y="3" width="6" height="18" rx="2" fill="#2b1b33"/></svg>';
const pulang=()=>pindah(rumah);

// ---------- misi, kotak, koleksi ----------
function halMisi(){mood('t2');const h=misi(),semua=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',pulang);
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu kotak stiker gratis.</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 🎵 10</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:20px 0"><button class="btn y" id="pk" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Kotak hari ini sudah dibuka':'🎁 Buka kotak misi'}</button></div>
  <h3>Cap pemusik</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu piala. Capmu tidak pernah hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?'🎵':''}</span>`).join('')}<span class="${isi===5?'on':''}">${PIALA[Math.min(5,Math.max(0,isi===5?S.cap/5-1:Math.floor(S.cap/5)))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;beri(10);sfx('koin');halMisi()});
  on('#pk',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();kotak(true,()=>{halMisi();if(md){confetti();modal(`<div style="font-size:110px;line-height:1.2">${PIALA[S.cap/5-1]}</div><h2>Piala baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn g" id="x">Hore!</button></div>`);on('#x',tutup)}})})}
const KOTAK=b=>`<svg viewBox="0 0 200 180"><path d="M24 74H176V164Q176 172 168 172H32Q24 172 24 164Z" fill="#1fb5c4"/><path d="M100 74H176V164Q176 172 168 172H100Z" fill="#1698a6"/><path d="M84 74H116V172H84Z" fill="#ffd23f"/><g ${b?'transform="translate(-14 -40) rotate(-14 20 74)"':''}><path d="M14 46H186V78H14Z" fill="#4fd0dc"/><path d="M84 46H116V78H84Z" fill="#ffb52e"/><path d="M100 46Q60 44 62 22Q72 4 100 46Q128 4 138 22Q140 44 100 46Z" fill="#e8364a"/></g><path d="M92 138V108L112 103V131" stroke="#e8364a" stroke-width="6" fill="none"/><circle cx="86" cy="138" r="8" fill="#e8364a"/><circle cx="106" cy="131" r="8" fill="#e8364a"/></svg>`;
function kotak(gratis,sesudah){const sisa=STIK.filter(s=>!S.st.includes(s.id));if(!sisa.length){if(gratis){beri(20);toast('Semua stiker sudah lengkap! Kamu mendapat 20 not.')}return sesudah()}
  if(!gratis){if(S.not<20)return toast(`Kumpulkan ${20-S.not} not lagi untuk membuka kotak.`);beri(-20)}
  const s=pick(sisa);S.st.push(s.id);const penuh=[...Array(8)].every((_,j)=>S.st.includes(s.set*8+j));if(penuh)beri(30);save();
  modal(`<h2>Ketuk kotaknya!</h2><button id="bp" class="pic" aria-label="Buka kotak">${KOTAK(false)}</button>`);
  $('#bp').onclick=()=>{sfx('kotak');$('#bp').disabled=true;$('#bp').innerHTML=KOTAK(true);setTimeout(()=>{confetti();modal(`<div class="pic">${s.o?tokoh({...s.o,g:'buka,atas'}):gambarStiker(s)}</div><h2>${s.n}</h2><p class="soft">${s.o?'Teman baru untuk band dan penarimu.':'Stiker baru untuk halaman '+HSET[s.set].n+'.'}</p>${penuh?'<p><b>Satu halaman lengkap! 🎵 +30 not</b></p>':''}<div class="row mid"><button class="btn g" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();sesudah()})},500)}}
function koleksi(tab){mood('t2');kepala('Koleksi',pulang);
  const isi=tab==='stiker'?`<div class="row" style="margin-bottom:12px"><button class="btn y" id="bl" ${S.not<20||S.st.length>=48?'disabled':''}>🎁 Buka kotak (20 not)</button><span class="soft">Isinya selalu stiker yang belum kamu punya. Hewan yang kamu dapat ikut tampil di band.</span></div>${HSET.map((s,i)=>`<h3>${s.n} (${[...Array(8)].filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb s8">${[...Array(8)].map((_,j)=>{const q=STIK[i*8+j];return S.st.includes(q.id)?`<button data-q="${q.id}" style="background:${s.w}">${gambarStiker(q)}${q.n}</button>`:`<div class="no"><div class="sil">${gambarStiker(q)}</div>Belum ada</div>`}).join('')}</div>`).join('')}`
   :`<p class="soft">Satu piala untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb">${PIALA.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`;
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['piala',`Piala ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('.tabs [data-t]',b=>koleksi(b.dataset.t));on('#bl',()=>kotak(false,()=>koleksi('stiker')));
  on('[data-q]',b=>{const q=STIK[+b.dataset.q],a=q.al||(q.o&&q.o.a);modal(`<div class="pic">${q.o?tokoh({...q.o,g:q.o.a?'jalan,ayun':q.o.g}):gambarStiker(q)}</div><h2>${q.n}</h2><p class="soft">${q.al?ALAT[q.al].n:HEWAN[q.o.s].n+(q.o.a?' dengan '+ALAT[q.o.a].n.toLowerCase():' yang suka menari')}</p><div class="row mid">${a&&CONTOH[a]?'<button class="btn y" id="by">🔊 Dengar bunyinya</button>':''}<button class="btn g" id="x">Tutup</button></div>`);on('#x',tutup);const y=$('#by');if(y)y.onclick=()=>CONTOH[a]()})}

// ---------- penariku ----------
const pilihHewan=()=>['kucing','kelinci','beruang','panda','harimau','katak'];
function rias(){mood('t2');kepala('Penariku',pulang);const tb=totBintang(),punya=new Set([...pilihHewan(),...temanBand().map(q=>q.o.s)]);
  app.innerHTML=`<div class="page"><div class="rias"><div class="cermin">${aku({g:'jalan,lambai'})}</div><div><h3>Hewan</h3><p class="soft">Hewan lain terbuka kalau stikernya sudah kamu punya.</p><div class="pilih hw">${Object.entries(HEWAN).map(([k,h])=>`<button data-s="${k}" class="${k===S.aku.s?'on':''} ${punya.has(k)?'':'no'}">${`<svg viewBox="22 -8 156 128" class="${punya.has(k)?'':'sil'}">${h.f(h.c,shade(h.c,-.25))}</svg>`}${punya.has(k)?h.n:'🔒'}</button>`).join('')}</div>
  <h3>Warna bulu</h3><div class="warna">${BULU.map((c,i)=>`<button data-w="${i}" class="${i===S.aku.w?'on':''}" style="background:${c||HEWAN[S.aku.s].c}" aria-label="Warna bulu ${i+1}"></button>`).join('')}</div><h3>Baju</h3><div class="warna">${BAJU.map((c,i)=>`<button data-b="${i}" class="${i===S.aku.b?'on':''}" style="background:${c}" aria-label="Baju ${i+1}"></button>`).join('')}</div>
  <h3>Hiasan kepala</h3><p class="soft">Bintangmu: ${tb}. Kumpulkan dari Panggung Irama, Lantai Tari, dan Piano Angka.</p><div class="pilih">${KOSTUM.map(([k,n,s],i)=>`<button data-h="${i}" class="${i===S.aku.t?'on':''} ${tb>=s?'':'no'}"><svg viewBox="22 -8 156 128">${HEWAN[S.aku.s].f(BULU[S.aku.w]||HEWAN[S.aku.s].c,shade(BULU[S.aku.w]||HEWAN[S.aku.s].c,-.25))}${TOPI[k]}</svg>${tb>=s?n:`🔒 ${s} bintang`}</button>`).join('')}</div></div></div><div class="row mid" style="margin-top:26px"><button class="btn b" id="ot">Halaman orang tua</button></div></div>`;
  const lagi=()=>{save();const y=$('.page').scrollTop;rias();$('.page').scrollTop=y};
  on('[data-s]',b=>{if(!punya.has(b.dataset.s))return toast(`Cari stiker ${HEWAN[b.dataset.s].n} di kotak stiker, ya!`);S.aku.s=b.dataset.s;S.aku.w=0;lagi()});on('[data-w]',b=>{S.aku.w=+b.dataset.w;lagi()});on('[data-b]',b=>{S.aku.b=+b.dataset.b;lagi()});
  on('[data-h]',b=>{const i=+b.dataset.h;if(tb<KOSTUM[i][2])return toast(`Kumpulkan ${KOSTUM[i][2]-tb} bintang lagi, ya!`);S.aku.t=i;lagi()});on('#ot',()=>pindah(ortu))}
function awal(){modal(`<h2>Siapa yang mau tampil?</h2><p>Pilih penarimu. Nanti kamu bisa menggantinya.</p><div class="pilih hw enam">${pilihHewan().map(k=>`<button data-s="${k}" class="${k===S.aku.s?'on':''}"><svg viewBox="22 -8 156 128">${HEWAN[k].f(HEWAN[k].c,shade(HEWAN[k].c,-.25))}</svg>${HEWAN[k].n}</button>`).join('')}</div><div class="row mid"><button class="btn g" id="go">Masuk studio!</button></div>`);
  on('[data-s]',b=>{S.aku.s=b.dataset.s;save();awal()});on('#go',()=>{S.baru=false;save();tutup();rumah()})}

// ---------- orang tua ----------
function ortu(){kepala('Halaman Orang Tua',()=>pindah(rias));const h=stat(),sum=k=>Object.values(S.hist).reduce((a,x)=>a+(x[k]||0),0);
  const K=[['Menjaga ketukan',`Panggung Irama: ${Object.keys(S.ir).length} dari 36 tantangan`,Object.keys(S.ir).length/36],['Gerak berirama',`Lantai Tari: ${Object.keys(S.tari).length} dari ${TARIAN.length} tarian pernah diikuti`,Object.keys(S.tari).length/TARIAN.length],['Membaca not angka',`Piano Angka: ${Object.keys(S.piano).length} dari ${PIANO.length} lagu`,Object.keys(S.piano).length/PIANO.length],['Membedakan bunyi',`Telinga Tajam: tingkat ${tingkatTel()+1} dari 4`,(tingkatTel()+1)/4],['Mencipta',`${S.lagu.length} lagu dan ${S.susun.length} tarian tersimpan`,Math.min(1,(S.lagu.length+S.susun.length)/8)]];
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${h.irama}</b>lagu irama hari ini</div><div><b>${h.tari}</b>tarian hari ini</div><div><b>${sum('lagu')}</b>pentas lagu buatan</div><div><b>${totBintang()}</b>bintang</div></div>
  <div class="misi" style="margin-top:8px">${K.map(([a,b,n])=>`<div><div class="tx">${a}<br><span class="soft">${b}</span><div class="bar"><i style="width:${100*n}%"></i></div></div></div>`).join('')}</div>
  <h3>Kaitan dengan pelajaran</h3><p>Lantai Tari mengikuti PJOK Bab 5, Aktivitas Gerak Berirama: variasi gerak langkah, ayunan lengan, dan kombinasi keduanya. Di Tebak Gerak, anak mengenali nama gerakannya.</p>
  <h3>Cara mendampingi</h3><p>Taruh iPad di tempat yang stabil dan sediakan ruang kosong selebar rentangan tangan sebelum menari. Aplikasi tidak memakai kamera, jadi tidak bisa menilai gerakan anak. Ikut menari atau menepuk hitungan “1 sampai 8” bersama akan sangat membantu.</p>
  <h3>Kalau ketukan terasa meleset</h3><p>Speaker atau headphone Bluetooth sering terlambat berbunyi. Setel ketukannya supaya permainan irama pas lagi. Setelan sekarang: ${MUS.geser} milidetik.</p><div class="row" style="margin-top:10px"><button class="btn b s" id="kal">🥁 Setel ketukan</button>${MUS.geser?'<button class="btn w s" id="nol">Kembalikan ke 0</button>':''}</div>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>Object.values(x).some(Boolean)).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}<br><span class="soft">${[['irama','lagu irama'],['tari','tarian'],['lagu','pentas lagu'],['piano','lagu piano'],['telinga','tebakan benar']].filter(([k])=>x[k]).map(([k,n])=>`${x[k]} ${n}`).join(', ')}</span></div></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Tentang musiknya</h3><p>Dua belas lagu di panggung adalah ciptaan sendiri untuk aplikasi ini. Lagu di Piano Angka adalah lagu lama yang sudah bebas hak cipta. Musik bergaya gamelan dan keroncong di sini disederhanakan, jadi bunyinya tidak sama persis dengan alat aslinya.</p>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn b s" id="bk2">${S.buka?'Kunci kembali panggung sesuai urutan':'Buka semua panggung'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama. Kalau tidak ada suara, periksa volume dan mode senyap iPad.</p></div>`;
  on('#kal',()=>pindah(kalibrasi));on('#nol',()=>{MUS.geser=0;musSave();ortu()});
  on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua panggung terbuka.':'Panggung mengikuti urutan lagi.')});
  on('#rs',()=>{modal(`<h2>Hapus semua kemajuan?</h2><p>Bintang, not, stiker, lagu, dan tarian buatan anak di aplikasi ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

document.addEventListener('contextmenu',e=>e.preventDefault());
layar=rumah;rumah();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
