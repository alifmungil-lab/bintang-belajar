const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-kali-v1';
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={koin:0,lv:{},st:[],fakta:{},sus:{},hist:{},har:null,cap:0,hero:0,cape:0,buddy:null,best:0,buka:false,baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},B=null;
const nanti=(f,ms)=>{const g=GEN;setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;B=null;tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
function confetti(){const e=['⭐','🎉','✨','🌟','🎊'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h){$('#modal').innerHTML=`<div class="win" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const heroSvg=()=>hero(HEROES[S.hero][1],CAPES[S.cape]);
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);

// ---------- kemajuan ----------
const LV=(i,j)=>PULAU[i].lv[j],sel=(i,j)=>S.lv[i+'-'+j]||0;
const tamat=i=>sel(i,4)>0;
const pulauBuka=i=>S.buka||i===0||i===4||tamat(i-1);
const lvBuka=(i,j)=>pulauBuka(i)&&(S.buka||j===0||sel(i,j-1)>0);
const berikut=i=>{for(let j=0;j<5;j++)if(!sel(i,j))return j;return -1};
const teman=()=>PULAU.flatMap((p,i)=>p.lv.map((l,j)=>({i,j,l}))).filter(x=>sel(x.i,x.j));
const stat=()=>S.hist[hari()]=S.hist[hari()]||{ok:0,no:0,menang:0,susun:0};
const bin=(o,k,ok)=>{const v=o[k]=o[k]||[0,0];v[ok?0:1]++;if(v[0]+v[1]>12){v[0]*=.75;v[1]*=.75}};
const fk=(a,b)=>Math.min(a,b)+'x'+Math.max(a,b);
const bobot=(a,b)=>{const v=S.fakta[fk(a,b)];if(!v)return 2;return .6+4*v[1]/(v[0]+v[1])};
function undi(list){let t=list.reduce((s,x)=>s+x.w,0)*Math.random();for(const x of list)if((t-=x.w)<=0)return x;return list[0]}

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;
    S.har={d,ids:[['benar','menang'][n%2],'susun',['runtun','kilat','sulit','bintang'][(n>>>3)%4]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,m.max?Math.max(old,n):old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length};

// ---------- kepala ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Koin">🪙 <span id="kn">${S.koin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function koin(n){S.koin+=n;const k=$('#kn');if(k)k.textContent=S.koin}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="justify-content:center;margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs" style="justify-content:center">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- peta ----------
const tegak=()=>innerHeight>innerWidth||innerWidth<700;
const POS={l:[[12,64],[34,80],[59,66],[84,78],[25,27],[54,25],[84,29]],p:[[24,86],[74,79],[25,64],[74,56],[25,38],[74,29],[27,14]]};
const garis=(a)=>a.map((p,i)=>{if(!i)return `M${p}`;const q=a[i-1],m=(p[0]+q[0])/2;return `C${m} ${q[1]} ${m} ${p[1]} ${p}`}).join('');
const jalan=(a,c)=>`<path d="${garis(a)}" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="1 17" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
const ombak=[...Array(24)].map((_,i)=>`<path d="M${30+(i%6)*165+(i*53)%70} ${50+Math.floor(i/6)*160+(i*71)%90}q9 -9 18 0q9 9 18 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>`).join('');
function peta(){mood('peta');kepala('Petualangan Perkalian');const P=POS[tegak()?'p':'l'],h=misi(),amb=siapAmbil();
  const akhir=S.akhir!=null&&pulauBuka(S.akhir)?S.akhir:0;
  app.innerHTML=`<div class="map"><svg class="waves" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ombak}</svg>
   <svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jalan(P.slice(0,4),'#fff3c4')}${jalan(P.slice(4),'#ffd0e6')}</svg>
   <span class="rute" style="--x:${tegak()?74:12}%;--y:${tegak()?95:93}%">Rute Tabel</span><span class="rute" style="--x:${tegak()?25:7}%;--y:${tegak()?50:8}%">Rute Bersusun</span>
   ${PULAU.map((p,i)=>{const b=pulauBuka(i),n=p.lv.filter((_,j)=>sel(i,j)).length;return `<button class="isl ${b?'':'lock'}" data-i="${i}" style="--x:${P[i][0]}%;--y:${P[i][1]}%">${i===akhir?`<span class="here">${heroSvg()}</span>`:''}${island(i)}<span class="nm">${b?'':'🔒 '}${p.n}<small>${b?`${n} dari 5 monster`:'Kalahkan raja sebelumnya'}</small></span></button>`}).join('')}</div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="kl"><i>📔</i>Koleksi${S.koin>=25&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="kt"><i>⚡</i>Kilat 60 detik</button><button id="jg"><i>💪</i>Latihan Jagoan</button><button id="bm"><i>📖</i>Buku Mantra</button><button id="lg"><i>🧒</i>Aku</button></nav>`;
  on('.isl',b=>{const i=+b.dataset.i;if(!pulauBuka(i))return toast(`Kalahkan ${LV(i-1,4).m[0]} di ${PULAU[i-1].n} dulu, ya!`);S.akhir=i;save();pindah(()=>pulau(i))});
  on('#ms',()=>pindah(halMisi));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#kt',mulaiKilat);on('#jg',jagoan);on('#bm',()=>pindah(()=>buku(2)));on('#lg',()=>pindah(aku))}
const NP={l:[[11,80],[30,64],[49,82],[67,62],[87,80]],p:[[25,90],[72,76],[27,60],[72,45],[46,30]]};
function pulau(i){mood('peta');const p=PULAU[i],P=NP[tegak()?'p':'l'],nx=berikut(i);kepala(p.n,()=>pindah(peta));
  app.innerHTML=`<div class="isle">${scene(i)}<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jalan(P,'#fff')}</svg><div class="sign"><h3>${p.t}</h3>${tamat(i)?'<span class="soft">Pulau ini sudah aman. Ayo kumpulkan semua bintang!</span>':''}</div>
  ${p.lv.map((l,j)=>{const b=lvBuka(i,j),s=sel(i,j);return `<button class="node ${l.boss?'boss':''} ${b&&j===nx?'next':''}" data-j="${j}" style="--x:${P[j][0]}%;--y:${P[j][1]}%">${monster(l.m,{sil:!b,happy:s>0})}<span class="nm">${b?l.m[0]:'🔒'}<small>${s?bint(s):b?'Siap dilawan':'Terkunci'}</small></span></button>`}).join('')}</div>`;
  on('.node',b=>{const j=+b.dataset.j;if(!lvBuka(i,j))return toast(`Taklukkan ${LV(i,j-1).m[0]} dulu, ya!`);pembuka(i,j)})}
function pembuka(i,j){const l=LV(i,j),s=sel(i,j);modal(`<div class="pic">${monster(l.m,{happy:s>0})}</div><h2>${l.m[0]}</h2><p class="soft">${l.t}</p>${s?`<div class="stars">${bint(s)}</div>`:`<p>${l.boss?'Raja pulau ini menantangmu!':'Monster jahil ini menghalangi jalan. Jawab soalnya, lalu jadikan ia teman!'}</p>`}
  <div class="row mid"><button class="btn w" id="x">Nanti</button><button class="btn b" id="bl">Pelajari dulu</button><button class="btn" id="go">Mulai!</button></div>`);
  on('#x',tutup);on('#go',()=>pindah(()=>tarung(i,j)));on('#bl',()=>pindah(()=>PULAU[i].susun?bukuSusun(l.g[0].split(':')[0],()=>pindah(()=>pulau(i))):buku(l.f[0],()=>pindah(()=>pulau(i)))))}

// ---------- menyusun daftar soal ----------
function soalTabel(tb,used,boss){const L=[];for(const t of tb)for(let n=1;n<=10;n++){const k=fk(t,n);if(used.has(k))continue;L.push({t,n,w:bobot(t,n)*(n===1||(n===10&&t!==10)?.35:1)})}
  if(!L.length){used.clear();return soalTabel(tb,used,boss)}const {t,n}=undi(L);used.add(fk(t,n));const [a,b]=Math.random()<.5?[t,n]:[n,t];
  const k=['opsi','opsi','ketik','hilang'];if(boss)k.push('ketik','hilang');if(a>1&&a<7)k.push('gambar');if(a>1&&a<6)k.push('jumlah');if(a!==b&&a>1&&b>1)k.push('pasang');return fakta(a,b,pick(k))}
function soalSusun(g){const [j,mode]=g.split(':');
  if(j==='puluhan')return puluhan(ri(2,9)*10,ri(2,9));if(j==='urai')return urai(...angka('tanpa'));if(j==='urai2')return urai(...angka('simpan'));
  return susun(...angka(j),mode)}
function buatSoal(l){const seen=new Set();if(l.f){const u=new Set();return [...Array(l.boss?12:8)].map(()=>soalTabel(l.f,u,l.boss))}
  return [...Array(l.q)].map((_,i)=>{let q,n=0;do q=soalSusun(l.g[i%l.g.length]);while(seen.has(q.key)&&n++<30);seen.add(q.key);return q})}

// ---------- pertarungan ----------
function tarung(i,j){const l=LV(i,j);mulai({i,j,latar:i,m:l.m,boss:l.boss,qs:buatSoal(l),lagu:l.boss?'raja':['hutan','pantai','gua','hutan','pantai','gua','hutan'][i],kembali:()=>pindah(()=>pulau(i))})}
const BONEKA=M('Boneka Jerami|kotak|#e8b75a|rambut|2|senyum|garis');
function jagoan(){const tb=[...new Set(PULAU.slice(0,4).flatMap((p,i)=>pulauBuka(i)?p.tb:[]))],u=new Set(),L=[];
  for(const t of tb)for(let n=2;n<=9;n++){const k=fk(t,n);if(!L.some(x=>x.k===k))L.push({k,t,n,w:bobot(t,n)+Math.random()*.5})}
  L.sort((a,b)=>b.w-a.w);const qs=shuffle(L.slice(0,8)).map(x=>fakta(...shuffle([x.t,x.n]),pick(['opsi','ketik','hilang'])));
  qs.splice(4,0,soalSusun(sel(5,1)?'simpan1:pandu':'tanpa:pandu'));qs.push(soalSusun(sel(5,3)?'simpan:sendiri':sel(4,2)?'tanpa2:sendiri':'tanpa:pandu'));
  pindah(()=>mulai({latar:0,m:BONEKA,latih:true,qs,lagu:'pantai',kembali:()=>pindah(peta)}))}
function mulai(o){B={...o,total:o.qs.length,done:0,qi:0,si:0,miss:0,langkah:o.qs.reduce((s,q)=>s+q.steps.length,0),run:0,try:0,inp:'',koin:0,salahSoal:0,busy:false};mood(o.lagu);
  kepala(o.latih?'Latihan Jagoan':`Melawan ${o.m[0]}`,()=>{modal(`<h2>Berhenti dulu?</h2><p>Soal yang sudah kamu jawab tidak dilanjutkan nanti.</p><div class="row mid"><button class="btn w" id="ya">Ya, keluar</button><button class="btn g" id="tdk">Lanjut main</button></div>`);on('#ya',o.kembali);on('#tdk',tutup)});
  const bd=S.buddy?LV(...S.buddy):null;
  app.innerHTML=`<div class="fight"><div class="stage" id="stg">${scene(o.latar)}<div class="combo" id="cmb" hidden></div><div class="hp"><span>${o.latih?'Tenaga boneka':'Kejahilan '+o.m[0]}</span><div><i id="hp" style="width:100%"></i></div></div>
   ${bd?`<div class="act bd">${monster(bd.m,{happy:true})}</div>`:''}<div class="act h" id="hr"><div>${heroSvg()}</div></div><div class="act mn ${o.boss?'big':''}" id="mn"><div>${monster(o.m)}</div></div></div><div class="panel" id="pn"></div></div>`;
  tampil()}
const soalKini=()=>B.qs[B.qi],stepKini=()=>soalKini().steps[B.si];
function pecahan(q,si){const t=Math.floor(q.a/10)*10,o=q.a%10;return `<div class="pecah"><span class="a">${q.a} ${T} ${q.b}</span><span class="${si===0?'on':''}">${t} ${T} ${q.b}${si>0?' = '+t*q.b:''}</span><span class="${si===1?'on':''}">${o} ${T} ${q.b}${si>1?' = '+o*q.b:''}</span></div>`}
function tampil(){const q=soalKini(),s=stepKini();B.inp='';B.busy=false;B.sel=[];
  const multi=q.steps.length>1;
  $('#pn').innerHTML=`<div class="ask ${q.col?'dua':''}">${q.col?kolom(q,B.si):q.kind==='urai'?pecahan(q,B.si):''}<div class="isi"><div class="q ${multi||s.vis?'md':''}" id="q">${s.q}</div>${s.sub?`<div class="sub">${s.sub}</div>`:''}<div id="hl"></div></div></div><div id="jw"></div>`;
  $('#pn').scrollTop=0;
  if(B.try===1)bantuan(s.h1,false);
  const J=$('#jw');
  if(s.ui==='opsi'){J.className='opsi';J.innerHTML=s.opts.map(x=>`<button data-v="${x}">${x}</button>`).join('');J.querySelectorAll('button').forEach(b=>b.onclick=()=>jawab(b.dataset.v,b))}
  else if(s.ui==='pasang'){J.className='kartu';J.innerHTML=s.opts.map((x,i)=>`<button data-i="${i}">${x}</button>`).join('');J.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(B.busy)return;sfx('tap');const i=+b.dataset.i;if(B.sel.includes(i)){B.sel=B.sel.filter(x=>x!==i);b.classList.remove('sel')}else{B.sel.push(i);b.classList.add('sel')}
      document.querySelectorAll('#q .slot').forEach((e,k)=>{const v=B.sel[k];e.textContent=v==null?'?':s.opts[v];e.classList.toggle('isi',v!=null)});
      if(B.sel.length===2)jawab(s.opts[B.sel[0]]*s.opts[B.sel[1]])})}
  else{J.className='keys';J.innerHTML=[1,2,3,4,5,6,7,8,9,'⌫',0,'Serang!'].map(k=>`<button data-k="${k}" class="${k==='⌫'?'del':k==='Serang!'?'go':''}" ${k==='⌫'?'aria-label="Hapus"':''}>${k}</button>`).join('');J.querySelectorAll('button').forEach(b=>b.onclick=()=>tekan(b.dataset.k))}}
function tekan(k){if(!B||B.busy||!$('#modal').hidden||!$('#jw')?.classList.contains('keys'))return;
  if(k==='Serang!'){if(B.inp)jawab(B.inp);return}sfx('tap');
  B.inp=k==='⌫'?B.inp.slice(0,-1):(B.inp+k).slice(0,4);isiKotak()}
function isiKotak(){const s=stepKini();let e=$('#q .slot');
  if(e){e.textContent=B.inp||'?';e.classList.toggle('isi',!!B.inp);return}
  const c=[...document.querySelectorAll(s.cell==='car'?'.col .car.hi':'.col .res.now')];const v=B.inp.padStart(c.length,' ');const lebih=B.inp.length>c.length;
  c.forEach((x,i)=>x.textContent=lebih?(i===c.length-1?B.inp:''):v[i].trim())}
addEventListener('keydown',e=>{if(!B)return;if(/^\d$/.test(e.key))tekan(e.key);else if(e.key==='Backspace')tekan('⌫');else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')tekan('Serang!')});
function bantuan(h,akhir){$('#hl').innerHTML=`<div class="help ${akhir?'akhir':''}"><button class="suara" id="bc" aria-label="Bacakan">🔊</button>${h}${akhir?'<button class="btn g s" id="ph">Aku paham!</button>':''}</div>`;$('#hl').style.width='100%';on('#bc',()=>baca(h));$('#hl').scrollIntoView({block:'nearest'})}
function jawab(v,btn){if(!B||B.busy)return;const q=soalKini(),s=stepKini(),ok=String(v)===String(s.ans),h=stat();
  if(B.try===0){if(s.fact||q.fact)bin(S.fakta,fk(...(s.fact||q.fact)),ok)}
  if(ok){B.busy=true;h.ok++;B.run=B.try===0?B.run+1:1;catat('benar');catat('runtun',B.run);if(B.try>0)B.salahSoal=1;
    if(btn)btn.classList.add('ok');document.querySelectorAll('#q .slot').forEach((e,k)=>{if(s.ui!=='pasang')e.textContent=v;e.classList.add('ok')});if(s.ui==='pasang')document.querySelectorAll('.kartu .sel').forEach(b=>b.classList.add('ok'));
    const c=$('#cmb');c.hidden=B.run<2;c.textContent=`🔥 ${B.run} beruntun`;
    const sup=B.run%5===0;if(sup){B.koin+=2;koin(2)}
    serang(sup,s.say||(sup?'Serangan super! +2 koin':pick(['Hebat!','Tepat!','Keren!','Mantap!','Betul!'])));save();nanti(lanjut,s.say?1350:sup?1250:950);return}
  B.miss++;B.try++;h.no++;B.run=0;$('#cmb').hidden=true;B.salahSoal=1;sfx('no');ejek();save();
  if(B.try===1){if(btn){btn.classList.add('bad');btn.disabled=true}
    if(s.ui==='pasang'){B.busy=true;nanti(tampil,700)}else{B.inp='';const k=$('#q .slot');if(k||s.cell){B.busy=true;(k||$('.col')).classList.add('shake');nanti(()=>{(k||$('.col'))?.classList.remove('shake');B.busy=false;isiKotak()},420)}bantuan(s.h1,false)}
  }else{B.busy=true;document.querySelectorAll('#jw button').forEach(b=>{b.disabled=true;if(b.dataset.v===String(s.ans))b.classList.add('ok')});
    const k=$('#q .slot');if(k&&s.ui!=='pasang'){k.textContent=s.ans;k.classList.add('ok')}else if(s.cell){B.inp=String(s.ans);isiKotak()}
    bantuan(s.h2,true);on('#ph',()=>{if(q.steps.length===1){B.qs.push(q);B.qi++;B.try=0;tampil()}else lanjut(true)})}}
function lanjut(){const q=soalKini();B.try=0;B.si++;
  if(B.si<q.steps.length){hpUp();return tampil()}
  if(q.kind!=='tabel'){bin(S.sus,q.kind,!B.salahSoal)}
  if(q.a){catat('susun');stat().susun++}
  B.salahSoal=0;B.si=0;B.qi++;B.done++;B.koin++;koin(1);hpUp();save();
  if(B.done>=B.total)return menang();tampil()}
function hpUp(){const q=soalKini(),f=q&&B.si?B.si/q.steps.length:0;$('#hp').style.width=Math.max(0,100*(1-(B.done+f)/B.total))+'%'}
const gerak=(e,k,o)=>e?.animate&&e.animate(k,o);
function kata(t,sisi){const k=document.createElement('div');k.className='kata';k.textContent=t;k.style.cssText=sisi==='k'?'left:50%;top:26%;transform:translateX(-50%)':'right:12%;top:26%';$('#stg').appendChild(k);const b=sisi==='k'?'translateX(-50%) ':'';gerak(k,[{transform:b+'scale(.6)',opacity:0},{transform:b+'scale(1.08)',opacity:1,offset:.2},{transform:b+'translateY(-16px)',opacity:1,offset:.85},{transform:b+'translateY(-24px)',opacity:0}],{duration:1200});setTimeout(()=>k.remove(),1150)}
function serang(sup,t){const st=$('#stg').getBoundingClientRect(),h=$('#hr').getBoundingClientRect(),m=$('#mn').getBoundingClientRect();sfx(sup?'super':'ok');kata(t,'k');
  gerak($('#hr'),[{transform:'none'},{transform:'translate(18px,-16px) rotate(5deg)'},{transform:'none'}],{duration:340});
  const x0=h.right-st.left-30,y0=h.top-st.top+h.height*.2,x1=m.left-st.left+m.width*.3,y1=m.top-st.top+m.height*.35;
  for(let i=0;i<(sup?5:1);i++){const p=document.createElement('div');p.className='peluru';p.textContent=sup?'🌟':'⭐';p.style.opacity=0;$('#stg').appendChild(p);const y=y1+(i-2)*(sup?26:0)*(sup?1:0);
    gerak(p,[{transform:`translate(${x0}px,${y0}px) scale(.5)`,opacity:1},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y)-30}px) scale(1) rotate(180deg)`,opacity:1},{transform:`translate(${x1}px,${y}px) scale(1.2) rotate(360deg)`,opacity:1}],{duration:380,delay:i*60});setTimeout(()=>p.remove(),390+i*60)}
  setTimeout(()=>{if(!$('#mn'))return;sfx('hit');gerak($('#mn'),[{transform:'none'},{transform:'translateX(22px) rotate(8deg)'},{transform:'translateX(-10px) rotate(-4deg)'},{transform:'none'}],{duration:360})},360)}
function ejek(){gerak($('#mn'),[{transform:'none'},{transform:'translateY(-22px) rotate(-7deg)'},{transform:'none'},{transform:'translateY(-14px) rotate(7deg)'},{transform:'none'}],{duration:620});kata(pick(['Hi hi, belum kena!','Coba lagi, ya!','Hampir!']),'m')}

function menang(){const o=B,r=o.miss/o.langkah,s=o.miss<=1||r<=.1?3:r<=.35?2:1;let bonus=s*3+(o.boss?10:0),baru=false,buka='';stat().menang++;catat('bintang',s===3?3:0);
  if(o.latih)catat('sulit');else{catat('menang');const k=o.i+'-'+o.j;baru=!S.lv[k];S.lv[k]=Math.max(S.lv[k]||0,s);if(baru){bonus+=5;if(!S.buddy)S.buddy=[o.i,o.j];if(o.boss&&PULAU[o.i+1]&&o.i!==3)buka=PULAU[o.i+1].n}}
  koin(bonus);save();sfx('menang');mood('menang');confetti();const g=GEN;B=null;
  $('#mn').firstElementChild.innerHTML=monster(o.m,{happy:true});$('#pn').innerHTML='';
  setTimeout(()=>{if(g!==GEN)return;const nx=!o.latih&&o.j<4;
   modal(`<div class="pic">${monster(o.m,{happy:true})}</div><div class="stars" aria-label="${s} dari 3 bintang">${bint(s)}</div><h2>${o.latih?'Latihanmu hebat!':baru?`${o.m[0]} jadi temanmu!`:`${o.m[0]} kagum padamu!`}</h2>
   <p>${s===3?'Hampir tanpa salah. Luar biasa!':s===2?'Bagus sekali! Main lagi untuk 3 bintang.':'Kamu pantang menyerah. Main lagi untuk menambah bintang!'}</p><p><b>🪙 +${o.koin+bonus} koin</b></p>${buka?`<p><b>${buka} sekarang terbuka!</b></p>`:''}
   <div class="row mid"><button class="btn w" id="ul">Main lagi</button>${nx?'<button class="btn g" id="nx">Monster berikutnya</button>':'<button class="btn g" id="nx">Lihat peta</button>'}</div>`);
   on('#ul',()=>o.latih?jagoan():pindah(()=>tarung(o.i,o.j)));on('#nx',()=>nx?pindah(()=>{pulau(o.i);pembuka(o.i,o.j+1)}):pindah(peta))},900)}

// ---------- kilat 60 detik ----------
function mulaiKilat(){modal(`<h2>⚡ Kilat 60 Detik</h2><p>Jawab perkalian sebanyak mungkin sebelum waktunya habis. Santai saja, salah juga tidak apa-apa.</p><p class="soft">Rekormu: ${S.best} jawaban benar</p><div class="row mid"><button class="btn w" id="x">Nanti</button><button class="btn" id="go">Mulai!</button></div>`);on('#x',tutup);on('#go',()=>pindah(kilat))}
function kilat(){mood('raja');const tb=[...new Set(PULAU.slice(0,4).flatMap((p,i)=>pulauBuka(i)?p.tb:[]))];let n=0,q,used=new Set(),kunci=false;const g=GEN;let sisa=60,last=performance.now();
  kepala('Kilat 60 Detik',()=>pindah(peta));
  app.innerHTML=`<div class="fight"><div class="stage">${scene(6)}<div class="combo" id="sk">⚡ 0</div><div class="hp"><span id="wk">60 detik</span><div><i id="hp" style="width:100%"></i></div></div><div class="act h" id="hr" style="left:50%;transform:translateX(-50%)"><div>${heroSvg()}</div></div></div><div class="panel" id="pn"></div></div>`;
  const soal=()=>{const L=[];for(const t of tb)for(let k=1;k<=10;k++)if(!used.has(fk(t,k)))L.push({t,n:k,w:bobot(t,k)});if(L.length<4)used.clear();const x=L.length?undi(L):{t:tb[0],n:3};used.add(fk(x.t,x.n));q=fakta(...shuffle([x.t,x.n]),'opsi');const s=q.steps[0];kunci=false;
    $('#pn').innerHTML=`<div class="ask"><div class="q">${s.q}</div></div><div class="opsi">${s.opts.map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div>`;
    document.querySelectorAll('.opsi button').forEach(b=>b.onclick=()=>{if(kunci)return;kunci=true;const ok=+b.dataset.v===s.ans;bin(S.fakta,fk(...q.fact),ok);stat()[ok?'ok':'no']++;b.classList.add(ok?'ok':'bad');
      if(ok){n++;catat('benar');sfx('ok');$('#sk').textContent='⚡ '+n;gerak($('#hr').firstElementChild,[{transform:'none'},{transform:'translateY(-22px)'},{transform:'none'}],{duration:260})}else{sfx('no');document.querySelector(`.opsi [data-v="${s.ans}"]`).classList.add('ok')}
      setTimeout(()=>{if(g===GEN&&sisa>0)soal()},ok?260:1300)})};
  soal();const iv=setInterval(()=>{if(g!==GEN)return clearInterval(iv);const t=performance.now();if(!document.hidden&&$('#modal').hidden)sisa-=Math.min(.5,(t-last)/1000);last=t;$('#wk').textContent=Math.max(0,Math.ceil(sisa))+' detik';$('#hp').style.width=Math.max(0,sisa/.6)+'%';
    if(sisa<=0){clearInterval(iv);kunci=true;const rek=n>S.best;S.best=Math.max(S.best,n);const k=Math.min(15,Math.ceil(n/2));koin(k);catat('kilat');save();sfx('menang');mood('menang');if(rek)confetti();
      modal(`<div class="pic">${heroSvg()}</div><h2>${n} jawaban benar!</h2><p>${rek?'Rekor baru! 🎉':`Rekormu masih ${S.best}. Ayo coba lagi!`}</p><p><b>🪙 +${k} koin</b></p><div class="row mid"><button class="btn w" id="x">Lihat peta</button><button class="btn" id="go">Main lagi</button></div>`);on('#x',()=>pindah(peta));on('#go',()=>pindah(kilat))}},100)}

// ---------- misi, peti, koleksi ----------
function halMisi(){const h=misi(),semua=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',()=>pindah(peta));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu peti stiker gratis.</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 🪙 10</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:18px 0"><button class="btn" id="pt" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Peti hari ini sudah dibuka':'🎁 Buka peti misi'}</button></div>
  <h3>Cap petualang</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu medali. Capmu tidak pernah hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?'⭐':''}</span>`).join('')}<span class="${isi===5?'on':''}">${EMAS[Math.min(5,Math.max(0,isi===5?S.cap/5-1:Math.floor(S.cap/5)))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;koin(10);sfx('koin');save();halMisi()});
  on('#pt',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();peti(true,()=>{halMisi();if(md){confetti();modal(`<div style="font-size:110px;line-height:1.2">${EMAS[S.cap/5-1]}</div><h2>Medali baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn g" id="x">Hore!</button></div>`);on('#x',tutup)}})})}
const PETI=(b)=>`<svg viewBox="0 0 200 170"><path d="M22 78H178V158C178 164 174 168 168 168H32C26 168 22 164 22 158Z" fill="#a8602c"/><path d="M100 78H178V158C178 164 174 168 168 168H100Z" fill="#8c4c20"/><g ${b?'transform="translate(0 -34) rotate(-9 22 78)"':''}><path d="M16 80V54C16 22 50 12 100 12C150 12 184 22 184 54V80Z" fill="#c77a3a"/><path d="M100 12C150 12 184 22 184 54V80H100Z" fill="#a8602c"/><path d="M40 20L52 16V80H40Z M148 16L160 20V80H148Z" fill="#ffd23f"/></g><path d="M40 82H52V168H40Z M148 82H160V168H148Z" fill="#ffd23f"/><rect x="84" y="70" width="32" height="38" rx="7" fill="#ffd23f"/><circle cx="100" cy="86" r="6" fill="#7a4a10"/><path d="M97 88H103V99H97Z" fill="#7a4a10"/></svg>`;
function peti(gratis,sesudah){const sisa=STIK.filter(s=>!S.st.includes(s.id));
  if(!sisa.length){if(gratis){koin(25);save();toast('Semua stiker sudah lengkap! Kamu mendapat 25 koin.')}return sesudah()}
  if(!gratis){if(S.koin<25)return toast(`Kumpulkan ${25-S.koin} koin lagi untuk membuka peti.`);koin(-25)}
  const s=pick(sisa);S.st.push(s.id);const penuh=SET[s.set].it.every((_,j)=>S.st.includes(s.set*8+j));if(penuh)koin(30);save();
  modal(`<h2>Ketuk petinya!</h2><button id="bp" class="pic" style="display:block;margin-top:14px" aria-label="Buka peti">${PETI(false)}</button>`);
  $('#bp').onclick=()=>{sfx('peti');$('#bp').disabled=true;$('#bp').innerHTML=PETI(true);setTimeout(()=>{confetti();modal(`<div style="font-size:120px;line-height:1.15">${s.e}</div><h2>${s.n}</h2><p class="soft">Stiker baru untuk halaman ${SET[s.set].n}</p>${penuh?'<p><b>Satu halaman lengkap! 🪙 +30 koin</b></p>':''}<div class="row mid"><button class="btn g" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();sesudah()})},500)}}
function koleksi(tab){kepala('Koleksi',()=>pindah(peta));const tm=teman();
  const isi={stiker:()=>`<div class="row" style="margin-bottom:12px"><button class="btn y" id="bl" ${S.koin<25||S.st.length>=48?'disabled':''}>🎁 Buka peti (25 koin)</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${SET.map((s,i)=>`<h3>${s.n} (${s.it.filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb s8">${s.it.map((x,j)=>S.st.includes(i*8+j)?`<div><div class="em">${x.e}</div>${x.n}</div>`:'<div class="no"><div class="em">?</div>Belum ada</div>').join('')}</div>`).join('')}`,
   monster:()=>`<p class="soft">Ketuk satu monster untuk mengajaknya menemanimu.</p>${PULAU.map((p,i)=>`<h3>${p.n}</h3><div class="alb m5">${p.lv.map((l,j)=>sel(i,j)?`<button data-b="${i},${j}" class="${S.buddy&&S.buddy[0]===i&&S.buddy[1]===j?'on':''}">${monster(l.m,{happy:true})}${l.m[0]}</button>`:`<div class="no">${monster(l.m,{sil:true})}Belum bertemu</div>`).join('')}</div>`).join('')}`,
   medali:()=>`<p class="soft">Satu medali untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb">${EMAS.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['monster',`Teman monster ${tm.length}/35`],['medali',`Medali ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-t]',b=>koleksi(b.dataset.t));on('#bl',()=>peti(false,()=>koleksi('stiker')));on('[data-b]',b=>{S.buddy=b.dataset.b.split(',').map(Number);save();const y=$('.page').scrollTop;koleksi('monster');$('.page').scrollTop=y;toast(LV(...S.buddy).m[0]+' siap menemanimu!')})}

// ---------- buku mantra ----------
const tabBuku=(k)=>`<div class="tabs"><button data-t="tb" class="${k==='tb'?'on':''}">Tabel perkalian</button><button data-t="ss" class="${k==='ss'?'on':''}">Perkalian bersusun</button></div>`;
function buku(n,kembali=()=>pindah(peta)){mood('peta');kepala('Buku Mantra',kembali);
  app.innerHTML=`<div class="page">${tabBuku('tb')}<div class="nums">${[1,2,3,4,5,6,7,8,9,10].map(x=>`<button data-n="${x}" class="${x===n?'on':''}">${x}</button>`).join('')}</div><div class="tbl">${[1,2,3,4,5,6,7,8,9,10].map(x=>`<button data-x="${x}">${x} ${T} ${n} = ${x*n}</button>`).join('')}</div><p class="soft">Ketuk satu baris untuk melihat gambar dan cara cepatnya.</p><div id="ct" style="margin-top:10px"></div></div>`;
  const lihat=x=>{const h=bantu2(x,n);$('#ct').innerHTML=`<div class="help akhir" style="max-width:none">${h}<button class="btn w s" id="bc">🔊 Bacakan</button></div>`;on('#bc',()=>baca(h))};lihat(3);
  on('[data-x]',b=>{lihat(+b.dataset.x);$('#ct').scrollIntoView({block:'nearest'})});on('[data-n]',b=>buku(+b.dataset.n,kembali));on('[data-t]',b=>b.dataset.t==='ss'&&bukuSusun('tanpa',kembali))}
const CONTOH={puluhan:[30,4],urai:[23,3],tanpa:[23,3],simpan:[27,4],ratus:[213,3],ratus2:[146,4]};
function bukuSusun(j,kembali=()=>pindah(peta)){j={tanpa2:'tanpa',simpan1:'simpan',urai2:'urai'}[j]||j;mood('peta');kepala('Buku Mantra',kembali);let [a,b]=CONTOH[j],si=0;
  const buat=()=>j==='puluhan'?puluhan(a,b):j==='urai'?urai(a,b):susun(a,b,'pandu');let q=buat();
  app.innerHTML=`<div class="page">${tabBuku('ss')}<div class="tabs">${[['puluhan','Puluhan'],['urai','Menguraikan'],['tanpa','Tanpa menyimpan'],['simpan','Menyimpan'],['ratus','Ratusan'],['ratus2','Ratusan menyimpan']].map(([k,n])=>`<button data-j="${k}" class="${k===j?'on':''}">${n}</button>`).join('')}</div><div id="dm"></div></div>`;
  const N=q=>q.steps.length;
  const gambar=()=>{const sls=si>=N(q),s=q.steps[si];const h=sls?`<b class="xl">${a} ${T} ${b} = ${a*b}</b><br>Selesai! Coba contoh lain, atau langsung bermain.`:s.h2+(s.say?`<br><b>${s.say}</b>`:'');
    $('#dm').innerHTML=`<div class="demo"><div>${q.col?kolom(q,si):q.kind==='urai'?pecahan(q,si):`<div class="q">${a} ${T} ${b}</div>`}</div><div class="help akhir"><h3>${sls?'Hasilnya':`Langkah ${si+1} dari ${N(q)}${s.sub?': '+s.sub:''}`}</h3><div>${h}</div><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button></div></div></div><div class="row"><button class="btn w" id="pr" ${si?'':'disabled'}>Kembali</button>${sls?'':'<button class="btn g" id="nx">Lanjut</button>'}<button class="btn b" id="ln">Contoh lain</button></div>`;
    on('#bc',()=>baca(h));on('#pr',()=>{si--;gambar()});on('#nx',()=>{si++;gambar()});on('#ln',()=>{[a,b]=j==='puluhan'?[ri(2,9)*10,ri(2,9)]:angka(j==='urai'?'tanpa':j);q=buat();si=0;gambar()})};
  gambar();on('[data-j]',b=>bukuSusun(b.dataset.j,kembali));on('[data-t]',b=>b.dataset.t==='tb'&&buku(2,kembali))}

// ---------- aku dan orang tua ----------
const pilihHero=()=>`<div class="pilih">${HEROES.map(([n,k],i)=>`<button data-h="${i}" class="${i===S.hero?'on':''}">${hero(k,CAPES[S.cape])}${n}</button>`).join('')}</div><div class="warna">${CAPES.map((c,i)=>`<button data-c="${i}" class="${i===S.cape?'on':''}" style="background:${c}" aria-label="Warna jubah ${i+1}"></button>`).join('')}</div>`;
const ikatHero=f=>{on('[data-h]',b=>{S.hero=+b.dataset.h;save();f()});on('[data-c]',b=>{S.cape=+b.dataset.c;save();f()})};
function aku(){kepala('Aku',()=>pindah(peta));app.innerHTML=`<div class="page"><h2>Pilih pahlawan dan warna jubahmu</h2>${pilihHero()}<div class="row mid" style="margin-top:26px"><button class="btn b" id="ot">Halaman orang tua</button></div></div>`;ikatHero(aku);on('#ot',()=>pindah(ortu))}
function awal(){modal(`<h2>Siapa pahlawanmu?</h2><p>Monster jahil menguasai tujuh pulau. Jawab perkalian mereka dan jadikan semuanya teman!</p>${pilihHero()}<div class="row mid"><button class="btn" id="go">Berangkat!</button></div>`);ikatHero(awal);on('#go',()=>{S.baru=false;save();pindah(peta)})}
function ortu(){kepala('Halaman Orang Tua',()=>pindah(aku));const h=stat(),tot=Object.values(S.hist).reduce((s,x)=>({ok:s.ok+x.ok,no:s.no+x.no}),{ok:0,no:0}),pr=(a,b)=>a+b?Math.round(100*a/(a+b))+'%':'–';
  const kel=(v)=>!v||v[0]+v[1]<2?'':v[0]/(v[0]+v[1])>=.8?'k2':v[0]/(v[0]+v[1])>=.5?'k1':'k0';const N=[2,3,4,5,6,7,8,9,10];
  const SN={puluhan:'Puluhan × satuan',urai:'Menguraikan bilangan',tanpa:'Bersusun tanpa menyimpan',simpan:'Bersusun menyimpan',ratusan:'Bersusun ratusan'};
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${h.ok}</b>jawaban benar hari ini</div><div><b>${pr(h.ok,h.no)}</b>ketepatan hari ini</div><div><b>${tot.ok}</b>jawaban benar sejak awal</div><div><b>${teman().length}/35</b>monster ditaklukkan</div></div>
  <h3>Penguasaan tabel perkalian</h3><p class="soft">Hijau sudah kuat, kuning hampir, merah perlu dilatih, polos belum cukup dicoba. Latihan Jagoan otomatis memilih yang merah dan belum dicoba.</p><div class="heat"><table><tr><th>${T}</th>${N.map(n=>`<th>${n}</th>`).join('')}</tr>${N.map(a=>`<tr><th>${a}</th>${N.map(b=>`<td class="${kel(S.fakta[fk(a,b)])}">${a*b}</td>`).join('')}</tr>`).join('')}</table></div>
  <h3>Perkalian bersusun</h3><div class="misi" style="margin-top:8px">${Object.entries(SN).map(([k,n])=>{const v=S.sus[k];return `<div><div class="tx">${n}<div class="bar"><i style="width:${v?100*v[0]/(v[0]+v[1]):0}%"></i></div></div><b>${v?pr(...v):'Belum dicoba'}</b></div>`}).join('')}</div><p class="soft">Angka ini menghitung soal yang selesai tanpa salah di semua langkahnya.</p>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>x.ok+x.no).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.ok} benar, ketepatan ${pr(x.ok,x.no)}</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn b s" id="bk2">${S.buka?'Kunci kembali pulau sesuai urutan':'Buka semua pulau dan monster'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua pulau terbuka.':'Pulau mengikuti urutan lagi.')});
  on('#rs',()=>{modal(`<h2>Hapus semua kemajuan?</h2><p>Koin, stiker, teman monster, dan catatan belajar di game ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>`);on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if(!B&&(layar===peta||app.querySelector('.isle'))&&$('#modal').hidden)layar()}},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
layar=peta;peta();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
