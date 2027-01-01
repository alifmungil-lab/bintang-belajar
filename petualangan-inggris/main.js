const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-petinggris-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
let S={poin:0,ep:{},st:[],hist:{},har:null,tk:0,sy:0,nama:'',umur:8,arti:false,buka:false,kata:{},kem:{},akhir:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},peta1=false;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;peta1=false;tutup();diam();layar=f;f()}
let tT;function toast(m,ms=2800){const t=$('#toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function confetti(){const e=['⭐','🎉','🎈','🎊','📖'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const aku_=(m='biasa')=>tokoh(AKUS[S.tk],m,{syal:SYAL[S.sy]});
const wajah=(j,m,o)=>svg('-92 -214 184 190',tokoh(j,m,o));
const utuh=(s)=>svg('-92 -236 184 244',s);
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);
const AKU=()=>S.nama||'Star';
const isi_=s=>s.replace('{aku}',AKU()).replace('{umurid}',['enam','tujuh','delapan','sembilan','sepuluh','sebelas','dua belas'][S.umur-6]).replace('{umur}',angka(S.umur));

// ---------- suara ----------
const ADA='speechSynthesis' in window;let suara=[],ujar=null,uGen=0;
const muat=()=>{if(ADA)suara=speechSynthesis.getVoices()};muat();if(ADA)speechSynthesis.onvoiceschanged=muat;
function pilihSuara(){const L=suara.filter(v=>v.lang.replace('_','-').toLowerCase().startsWith('en'));for(const p of ['samantha','ava','allison','google us','karen','daniel','moira']){const v=L.find(v=>v.name.toLowerCase().includes(p));if(v)return v}return L.find(v=>/en.us/i.test(v.lang))||L[0]||null}
const diam=()=>{uGen++;if(ADA)speechSynthesis.cancel();document.querySelectorAll('.bicara').forEach(x=>x.classList.remove('bicara'))};
// bicara lalu panggil selesai() satu kali, juga kalau perangkat tidak punya suara
function bicara(t,siapa,lambat,selesai){diam();const g=uGen;let sudah=false;const end=()=>{if(sudah||g!==uGen)return;sudah=true;document.querySelectorAll('.bicara').forEach(x=>x.classList.remove('bicara'));selesai&&selesai()};
  const tk=document.querySelector(`[data-tk="${siapa}"]`);if(tk)tk.classList.add('bicara');
  const lama=900+t.length*(lambat?130:85);
  if(!ADA){setTimeout(end,Math.min(lama,1800));return}
  setTimeout(()=>{if(g!==uGen)return;try{ujar=new SpeechSynthesisUtterance(t.replace(/\.\.\./g,', '));ujar.lang='en-US';const v=pilihSuara();if(v)ujar.voice=v;ujar.rate=lambat?.55:.82;ujar.pitch=siapa==='me'?1.25:(ORG[siapa]||[0,0,1])[2];ujar.onend=end;ujar.onerror=end;speechSynthesis.speak(ujar)}catch(e){}setTimeout(end,lama*1.6+1500)},70)}

// ---------- kata yang bisa diketuk ----------
const kunciKata=w=>KAMUS[w]?w:KAMUS[w.toLowerCase()]?w.toLowerCase():null;
const kata=s=>isi_(s).split(/([A-Za-z]+(?:-[a-z]+)?(?:'s)?)/).map((w,i)=>{const k=i%2&&kunciKata(w);return k?`<span class="kt" data-k="${k}">${w}</span>`:w}).join('');
document.addEventListener('click',e=>{const k=e.target.closest('.kt');if(!k||k.closest('button'))return;e.stopPropagation();const n=k.dataset.k;toast(`<b>${n}</b> = ${KAMUS[n]}`,4200);bicara(n,'pip',1);if(!S.kata[n]){S.kata[n]=1;catat('kata')}save()},true);

// ---------- kemajuan ----------
const bt=(i,j)=>S.ep[i+'-'+j]||0,banyak=i=>BAB[i].ep.filter((_,j)=>bt(i,j)).length,tot=()=>BAB.reduce((a,_,i)=>a+banyak(i),0);
const babBuka=i=>S.buka||i===0||banyak(i-1)>=2,epBuka=(i,j)=>babBuka(i)&&(S.buka||j===0||bt(i,j-1)>0);
const stat=()=>S.hist[hari()]=S.hist[hari()]||{cerita:0,main:0};
function nilai(k,ok){const a=S.kem[k]=S.kem[k]||[0,0];a[1]++;if(ok)a[0]++}
function misi(){const d=hari();if(!S.har||S.har.d!==d){const n=bibit(d);S.har={d,ids:['cerita',['ngobrol','ajaib'][n%2],['baca','kata'][(n>>>3)%2]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)setTimeout(()=>toast('🎯 Misi selesai: '+m.t),id==='kata'?4300:600)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala dan musik ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Balon">🎈 <span id="kn">${S.poin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function poin(n){S.poin+=n;const k=$('#kn');if(k)k.textContent=S.poin}
function setMusik(){if(!$('#modal').hidden)return;const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- peta ----------
const tegak=()=>innerHeight>innerWidth;
const POS=[[[15,68],[25,15]],[[32,31],[72,26]],[[50,69],[27,42]],[[68,29],[73,54]],[[85,66],[27,70]],[[90,23],[73,83]]];
function peta(){peta1=true;mood('peta');kepala('Petualangan Bahasa Inggris');const P=POS.map(p=>p[tegak()?1:0]),amb=siapAmbil(),ak=babBuka(S.akhir)?S.akhir:0;
  const jl=P.map((p,i)=>{if(!i)return `M${p}`;const q=P[i-1];return tegak()?`C${q[0]} ${(p[1]+q[1])/2} ${p[0]} ${(p[1]+q[1])/2} ${p}`:`C${(p[0]+q[0])/2} ${q[1]} ${(p[0]+q[0])/2} ${p[1]} ${p}`}).join('');
  app.innerHTML=`<div class="map">${svg('0 0 1000 700',`<rect width="1000" height="700" fill="#8fdbe6"/>${awan(90,70,1,'#c9f0f4')+awan(520,60,1.3,'#c9f0f4')+awan(900,420,1.2,'#c9f0f4')+awan(300,560,1.5,'#c9f0f4')+awan(660,620,1.1,'#c9f0f4')+awan(40,350,1,'#c9f0f4')+awan(430,300,.8,'#fff')+awan(790,560,.8,'#fff')}`,'class="lt" preserveAspectRatio="xMidYMid slice"')}<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${jl}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
   ${BAB.map((b,i)=>{const o=babBuka(i);return `<button class="plt ${o?'':'kun'}" data-i="${i}" style="--x:${P[i][0]}%;--y:${P[i][1]}%"><span class="pl">${pulau(i)}</span>${i===ak?`<span class="here">${balon(aku_('tawa'))}</span>`:''}<span class="nm">${o?'':'🔒 '}${b.n}<small>${o?`${banyak(i)} dari 4 halaman`:b.id}</small></span></button>`}).join('')}</div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="ng"><i>💬</i>Ngobrol</button><button id="aj"><i>✨</i>Kalimat Ajaib</button><button id="bu"><i>📖</i>Buku Ceritaku</button><button id="kl"><i>🦊</i>Koleksi${S.poin>=20&&S.st.length<STIKER.length?'<span class="dot">!</span>':''}</button><button id="ak"><i>🧣</i>Tentang aku</button></nav>`;
  on('.plt',b=>{const i=+b.dataset.i;if(!babBuka(i))return toast(`Kumpulkan 2 halaman di ${BAB[i-1].n} dulu, ya!`);S.akhir=i;save();pindah(()=>daftar(i))});
  on('#ms',()=>pindah(halMisi));on('#ng',()=>pindah(ngobrol));on('#aj',()=>pindah(ajaib));on('#bu',()=>pindah(buku_));on('#kl',()=>pindah(()=>koleksi('st')));on('#ak',()=>pindah(aku))}
const latarK=(n)=>svg('0 0 1000 560',`<g>${LATAR[n]()}</g>`,'class="lt" preserveAspectRatio="xMidYMid slice"');
function daftar(i){const B=BAB[i],nx=B.ep.findIndex((_,j)=>!bt(i,j));mood(B.mood);kepala(B.n,()=>pindah(peta));
  app.innerHTML=`<div class="dft">${latarK(B.ep[0].sc.bg)}<div class="isi"><p class="ajar">${B.id}. ${B.ajar}</p><div class="kartu4">${B.ep.map((e,j)=>{const o=epBuka(i,j);return `<button class="krt ${o?'':'kun'} ${o&&j===nx?'baru':''}" data-j="${j}"><span class="gb">${gbr(e.hal)}</span><span class="jd"><b>${e.t}</b><small>${o?e.id:'🔒 Selesaikan cerita sebelumnya'}</small></span>${o?`<span class="bt">${bint(bt(i,j))}</span>`:''}</button>`}).join('')}</div></div></div>`;
  on('.krt',b=>{const j=+b.dataset.j;if(!epBuka(i,j))return toast('Selesaikan cerita sebelumnya dulu, ya!');mulai(i,j)})}
const gbr=h=>ORG[h]?utuh(tokoh(ORG[h][1],'tawa',{aks:ORG[h][3]})):ikon(/^(canteen|library)$/.test(h)?'room:'+h:h);

// ---------- adegan ----------
let A=null; // {it:{id:{a,s,x,y,z}},sc}
const dasar=a=>a.split('@')[0],skala=a=>+(a.split('@')[1]||1);
const jenisSlot=a=>{a=dasar(a);return /^(room|tutup):/.test(a)?'room':/house$/.test(a)?'house':/chair$/.test(a)?'chair':a};
const punyaDepan=a=>!!AIK[dasar(a)+'_f'];
function slot(ref,rel){const r=A.it[ref];if(!r)return null;const t=SLOT[jenisSlot(r.a)],q=t&&t[rel];if(!q)return null;const k=(/bigchair/.test(r.a)?1.3:/smallchair/.test(r.a)?.55:1)*r.s;return {x:r.x+q[0]*k,y:r.y+(rel==='in front of'?q[1]:q[1]*k),z:r.z+q[2]}}
function taruh(id,sp){const a=sp[0];let p;if(typeof sp[1]==='number')p={x:sp[1],y:500+(sp[2]||0),z:10};else{p=slot(sp[2],sp[1]);if(!p)throw Error('slot '+sp);p.x+=sp[3]||0}A.it[id]={a,s:skala(a),...p}}
const namaB=id=>{const a=dasar(A.it[id].a);if(a.startsWith('t:'))return ORG[a.slice(2)][0];if(a.startsWith('room:'))return 'the '+a.slice(5).replace('music','music room');if(a.startsWith('tutup:'))return 'the door';if(a.startsWith('n:'))return 'the '+a.split(':')[1]+'s';return NAMA[a]||'the '+a};
const tanpaThe=s=>s.replace(/^the /,'');
function bukaAdegan(sc){A={it:{},sc,bg:sc.bg,mood:{...sc.mood}};Object.entries(sc.it).forEach(([id,sp])=>taruh(id,sp))}
const gaya=(x,y,s)=>`transform:translate(${x}px,${y}px) scale(${s})`;
function gambarAdegan(){const npc=A.sc.npc||[];$('#stg').innerHTML=`<svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMax meet" id="sv"><g id="lat">${LATAR[A.bg]()}</g><g id="org">${npc.map((w,n)=>`<g transform="translate(${905-n*128} ${508-n*6})"><g class="tk" data-tk="${w}"></g></g>`).join('')}<g transform="translate(182 514) scale(.62)"><g class="tk" data-tk="pip"></g></g><g transform="translate(88 520)"><g class="tk" data-tk="me"></g></g></g><g id="bnd"></g><g id="ats"></g></svg>`;orang();sinkron();
  $('#sv').addEventListener('click',ketukAdegan)}
function orang(){document.querySelectorAll('#org .tk').forEach(g=>{const w=g.dataset.tk,m=A.mood[w]||'biasa';if(g.dataset.m===m)return;g.dataset.m=m;g.innerHTML=w==='me'?aku_(m):tokoh(ORG[w][1],m,{aks:ORG[w][3]})})}
function sinkron(){const B=$('#bnd'),L=[];for(const id in A.it){const o=A.it[id];L.push([o.z,id,o,0]);if(punyaDepan(o.a))L.push([o.z+1,id,o,1])}
  L.sort((a,b)=>a[0]-b[0]);const ada=new Map([...B.children].map(g=>[g.dataset.q,g])),urut=L.map(([,id,,d])=>id+(d?'#':''));
  for(const [q,g] of ada)if(!urut.includes(q)){g.remove();ada.delete(q)}
  L.forEach(([,id,o,d],n)=>{const q=urut[n];let g=ada.get(q);if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.q=q;g.dataset.id=id;g.setAttribute('class','it'+(o.bayang?' bayang':''));g.innerHTML='<g class="isi"></g>';g.style.cssText=gaya(o.x,o.y,o.s);ada.set(q,g)}
    if(g.dataset.a!==o.a){if(g.dataset.a)g.firstChild.classList.add('pop');g.dataset.a=o.a;g.firstChild.innerHTML=d?potong(AIK[dasar(o.a)+'_f']()):benda(dasar(o.a))}});
  const kini=[...B.children].map(g=>g.dataset.q);if(kini.join()!==urut.join())urut.forEach(q=>B.appendChild(ada.get(q)));
  void B.getBoundingClientRect();L.forEach(([,,o],n)=>{const g=ada.get(urut[n]),t=gaya(o.x,o.y,o.s);if(g.dataset.t&&g.dataset.t!==t){const i=g.firstChild;i.classList.remove('lompat');void i.getBoundingClientRect();i.classList.add('lompat')}g.dataset.t=t;g.style.cssText=t})}
function fx(f){if(!f)return;if(f.ganti)for(const k in f.ganti){A.it[k].a=f.ganti[k]+(A.it[k].a.includes('@')?'@'+skala(A.it[k].a):'')}if(f.hapus)f.hapus.forEach(k=>delete A.it[k]);if(f.tambah)for(const k in f.tambah)taruh(k,f.tambah[k]);if(f.pindah)pindahB(...f.pindah);if(f.mood)Object.assign(A.mood,f.mood);if(f.latar){A.bg=f.latar;$('#lat').innerHTML=LATAR[f.latar]()}orang();sinkron()}
function pindahB(id,rel,ref){const p=slot(ref,rel);if(!p)return false;Object.assign(A.it[id],p);return true}
const titikSvg=e=>{const s=$('#sv'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())};
let cari=null; // saat anak harus mengetuk benda tertentu
const tengah=id=>{const o=A.it[id],g=document.querySelector(`#bnd [data-q="${id}"] .isi`);try{const b=g.getBBox();return {x:o.x+(b.x+b.width/2)*o.s,y:o.y+(b.y+b.height/2)*o.s}}catch(e){return {x:o.x,y:o.y-40}}};
function ketukAdegan(e){if(A.sibuk)return;const g=e.target.closest&&e.target.closest('.it:not(.bayang)'),p=titikSvg(e);let id=g&&g.dataset.id;
  if(cari){const c=tengah(cari.id);if(Math.hypot(p.x-c.x,p.y-c.y)<52)id=cari.id;if(id)return cari.f(id)}
  if(id&&!cari){goyang(id);const n=namaB(id);toast(`<b>${n}</b>`,1600);bicara(n,'pip')}}
const goyang=id=>document.querySelectorAll(`#bnd [data-id="${id}"] .isi`).forEach(i=>{i.classList.remove('goyang','lompat');void i.getBoundingClientRect();i.classList.add('goyang')});
const sorot=id=>{const c=tengah(id);$('#ats').innerHTML=`<circle class="sorot" cx="${c.x}" cy="${c.y}" r="62"/>`};

// ---------- satu cerita ----------
let C=null;
const keluar=()=>{const i=C.i;modal('<h2>Berhenti dulu?</h2><p>Cerita ini akan dimulai lagi dari awal nanti.</p><div class="row mid"><button class="btn w" id="ya">Berhenti</button><button class="btn g" id="tdk">Lanjut bermain</button></div>');on('#tdk',tutup);on('#ya',()=>pindah(()=>daftar(i)))};
function mulai(i,j){C={i,j,e:BAB[i].ep[j],n:0,salah:0};pindah(()=>{mood(BAB[i].mood);main_()})}
function main_(){kepala(C.e.t,keluar);app.innerHTML=`<div class="crt"><div class="maju" id="mj"></div><div class="stg" id="stg"></div><div class="pnl" id="pnl"></div></div>`;if(C.n===0||!A)bukaAdegan(C.e.sc);gambarAdegan();langkah()}
function lanjut(){C.n++;if(C.n>=C.e.bt.length)return pindah(()=>halaman(C.i,C.j,true));langkah()}
function langkah(){const x=C.e.bt[C.n];cari=null;A.sibuk=false;$('#ats').innerHTML='';diam();
  $('#mj').innerHTML=C.e.bt.filter(b=>b[0]!=='x').map((b)=>{const n=C.e.bt.indexOf(b);return `<i class="${n<C.n?'on':n===C.n?'kini':''}"></i>`}).join('');
  if(x[0]==='x'){bukaAdegan(x[1]);gambarAdegan();C.n++;return langkah()}
  ({s:bSay,r:bJawab,t:bKetuk,d:bGeser,m:bAjaib,b:bSusun,c:bHitung,l:bDengar})[x[0]](x)}
// panel percakapan. o: {en,id,siapa,ajak,isi,sembunyi}
function panel(o){const w=o.siapa,j=w==='me'?AKUS[S.tk]:ORG[w][1],m=A.mood[w]||'biasa';
  $('#pnl').innerHTML=`<div class="bcr"><div class="muk" id="muk">${wajah(j,m,w==='me'?{syal:SYAL[S.sy]}:{aks:ORG[w][3]})}<b>${w==='me'?AKU():ORG[w][0]}</b></div><div class="bal">${o.en?`<p class="en ${o.sembunyi?'hid':''}" id="en">${kata(o.en)}</p>${o.sembunyi?'<p class="ds" id="ds">🎧 Dengarkan baik-baik!</p>':''}`:''}${o.ajak?`<p class="ajk">${o.ajak}</p>`:''}<p class="idn" id="idn" ${S.arti&&o.id&&!o.sembunyi?'':'hidden'}>${isi_(o.id||'')}</p></div>
   ${o.en?`<div class="alat"><button id="sp" aria-label="Dengarkan lagi">🔊</button><button id="pl" aria-label="Dengarkan pelan">🐢</button><button id="ar">${o.sembunyi?'Lihat tulisan':'Arti'}</button></div>`:''}</div><div class="akt" id="akt">${o.isi||''}</div><div class="bls" id="bls" role="status"></div>`;
  const en=o.en&&isi_(o.en);if(en){on('#sp',()=>bicara(en,w));on('#pl',()=>bicara(en,w,1));on('#ar',()=>{if($('#en').classList.contains('hid'))buka_();else{const d=$('#idn');d.hidden=!d.hidden;document.querySelectorAll('.op small').forEach(s=>s.hidden=d.hidden)}});bicara(en,w);if(o.sembunyi&&!ADA)buka_()}}
const buka_=()=>{const e=$('#en');if(e)e.classList.remove('hid');const d=$('#ds');if(d)d.remove();const a=$('#ar');if(a)a.textContent='Arti'};
const arti=()=>{const d=$('#idn');if(d&&d.textContent)d.hidden=false;document.querySelectorAll('.op small').forEach(s=>s.hidden=false)};
function balas(h,ok){const b=$('#bls');b.className='bls '+(ok?'ya':'no');b.innerHTML=h}
function terus(h='',t='Lanjut'){const a=$('#akt');if(h)balas(h,1);const b=document.createElement('button');b.className='btn g nx';b.id='nx';b.innerHTML=t+' ▶';$('#bls').after(b);b.onclick=()=>{sfx('tap');lanjut()};b.scrollIntoView({block:'nearest'})}
const PUJI=['Great!','Good job!','Yes!','Well done!','Super!','You did it!'];
function benar(jenis,x,f,h){sfx('ok');nilai(jenis,!C.s1);cari=null;$('#ats').innerHTML='';fx(f);terus(h||`<b>${pick(PUJI)}</b>`)}
function salah(h){sfx('no');C.salah++;C.s1++;balas(h,0);if(C.s1>1)arti()}
const ulang=()=>{C.s1=0};
function bSay(x){fx(x[4]);panel({siapa:x[1],en:x[2],id:x[3]});terus()}
function opsi(L,f){return kocok(L.map((o,n)=>[o,n])).map(([o,n])=>`<button class="op" data-n="${n}">${f(o)}</button>`).join('')}
function bJawab(x){ulang();const saya=x[1]==='me';if(x[5]&&x[5].sorot){sorot(x[5].sorot)}if(x[5]&&x[5].tambah)fx(x[5]);
  panel({siapa:x[1],en:saya?'':x[2],id:x[3],ajak:saya?x[2]:'',isi:`<div class="ops">${opsi(x[4],o=>`${isi_(o[0])}<small ${S.arti?'':'hidden'}>${isi_(o[1])}</small>`)}</div>`});
  on('.op',b=>{if(b.disabled)return;const o=x[4][+b.dataset.n];if(+b.dataset.n===0){document.querySelectorAll('.op').forEach(q=>{q.disabled=true;if(q!==b)q.classList.add('pdr')});b.classList.add('ya');bicara(isi_(o[0]),'me');benar('jawab',x,x[5]&&x[5].mood?{mood:x[5].mood}:null,`<b>${pick(PUJI)}</b> ${isi_(o[1])}`)}else{b.disabled=true;b.classList.add('tdk');salah(o[2]);if(saya)document.querySelectorAll('.op small').forEach(s=>s.hidden=false)}})}
function bKetuk(x){ulang();if(x[6])fx({tambah:x[6]});panel({siapa:x[1],en:x[2],id:x[3],ajak:'👆 Ketuk bendanya di gambar.'});
  cari={id:x[4],f:id=>{if(id===x[4]){goyang(id);A.sibuk=true;benar('ikut',x,x[5]);}else{goyang(id);salah(`Itu <b>${namaB(id)}</b>. Baca atau dengarkan lagi, ya.`);if(C.s1>1)sorot(x[4])}}}}
// pilih beberapa tempat tujuan yang tidak saling menutupi
function tujuan(x){const [,,,,id,rel,ref]=x,B=[[rel,ref]],ti=(r,f)=>{const p=slot(f,r);return p&&{x:p.x,y:p.y-34}},jauh=q=>{const p=ti(...q);return p&&p.y<548&&p.x<800&&p.x>215&&B.every(b=>{const o=ti(...b);return Math.hypot(o.x-p.x,o.y-p.y)>84})};
  const C2=kocok([...['on','in','under','in front of','next to'].map(r=>[r,ref]),...Object.keys(A.it).filter(k=>k!==id&&k!==ref&&SLOT[jenisSlot(A.it[k].a)]).flatMap(k=>['on','in','under','in front of'].map(r=>[r,k]))]);
  for(const q of C2)if(B.length<4&&jauh(q))B.push(q);return B.map(b=>({b,...ti(...b)}))}
function bGeser(x){ulang();const [,w,en,idn,id,rel,ref]=x;panel({siapa:w,en,id:idn,ajak:`👆 Geser <b>${tanpaThe(namaB(id))}</b> ke lingkaran yang tepat, atau ketuk lingkarannya.`});const T_=tujuan(x);A.sibuk=true;
  $('#ats').innerHTML=T_.map((t,n)=>`<g class="tuju" data-n="${n}" role="button" aria-label="${t.b[0]} ${namaB(t.b[1])}"><circle cx="${t.x}" cy="${t.y}" r="38"/></g>`).join('');
  const pilih=n=>{const t=T_[n],[r,f]=t.b;pindahB(id,r,f);sinkron();if(n===0){lepas();benar('tempat',x,null,`<b>${pick(PUJI)}</b> ${besar(namaB(id))} ${jmk(id)} ${rel} ${namaB(ref)}.`);bicara(`${besar(namaB(id))} ${jmk(id)} ${rel} ${namaB(ref)}.`,'me')}else{const s=`${besar(namaB(id))} ${jmk(id)} <b>${r}</b> ${namaB(f)}`;salah(`${s} (${HID[r]}). Coba tempat lain!`);if(C.s1>1)document.querySelector('.tuju').classList.add('bntu')}};
  document.querySelectorAll('.tuju').forEach(g=>g.onclick=e=>{e.stopPropagation();pilih(+g.dataset.n)});
  const sv=$('#sv');let tarik=null;const el=()=>document.querySelector(`#bnd [data-q="${id}"]`);
  const turun=e=>{const c=tengah(id),p=titikSvg(e);const g=e.target.closest('.it');if(Math.hypot(p.x-c.x,p.y-c.y)<70||(g&&g.dataset.id===id)){tarik={dx:A.it[id].x-p.x,dy:A.it[id].y-p.y,g:0,x0:p.x,y0:p.y};el().classList.add('seret');try{sv.setPointerCapture(e.pointerId)}catch(_){}}};
  const gerak=e=>{if(!tarik)return;const p=titikSvg(e);if(Math.hypot(p.x-tarik.x0,p.y-tarik.y0)>10&&!tarik.g){tarik.g=1;$('#bnd').appendChild(el())}if(tarik.g)el().style.cssText=gaya(p.x+tarik.dx,p.y+tarik.dy,A.it[id].s)};
  const naik=e=>{if(!tarik)return;const g=tarik.g;tarik=null;el().classList.remove('seret');if(!g)return;const p=titikSvg(e);let b=-1,j=115;T_.forEach((t,n)=>{const d=Math.hypot(t.x-p.x,t.y-p.y);if(d<j){j=d;b=n}});el().dataset.t='';if(b<0)sinkron();else pilih(b)};
  const lepas=()=>{sv.removeEventListener('pointerdown',turun);sv.removeEventListener('pointermove',gerak);sv.removeEventListener('pointerup',naik);sv.removeEventListener('pointercancel',naik)};
  sv.addEventListener('pointerdown',turun);sv.addEventListener('pointermove',gerak);sv.addEventListener('pointerup',naik);sv.addEventListener('pointercancel',naik)}
const besar=s=>s[0].toUpperCase()+s.slice(1),jmk=id=>/s$/.test(namaB(id))&&/books|noodles|pencils/.test(namaB(id))?'are':'is';
// kalimat ajaib: kepingan kata menggerakkan benda
function papanAjaib(id,rels,refs,cb){const z={rel:null,ref:null};const gb=()=>{$('#akt').innerHTML=`<div class="strip"><span>${besar(namaB(id))} ${jmk(id)}</span><span class="lub ${z.rel?'isi':''}">${z.rel||'?'}</span><span class="lub ${z.ref?'isi':''}">${z.ref?namaB(z.ref):'?'}</span><button class="btn y" id="go" ${z.rel&&z.ref?'':'disabled'}>✨ Go!</button></div><div class="kepl"><div>${rels.map(r=>`<button class="kp ${z.rel===r?'on':''}" data-r="${r}">${r}<small ${S.arti?'':'hidden'}>${HID[r]}</small></button>`).join('')}</div><div>${refs.map(r=>`<button class="kp b ${z.ref===r?'on':''}" data-f="${r}">${namaB(r)}</button>`).join('')}</div></div>`;
    on('[data-r]',b=>{z.rel=b.dataset.r;bicara(z.rel,'pip');gb()});on('[data-f]',b=>{z.ref=b.dataset.f;bicara(namaB(z.ref),'pip');gb()});on('#go',()=>{const ok=pindahB(id,z.rel,z.ref),s=`${besar(namaB(id))} ${jmk(id)} ${z.rel} ${namaB(z.ref)}.`;if(ok)sinkron();else goyang(z.ref);cb(z.rel,z.ref,ok,s,gb)})};gb()}
const bayangan=(id,rel,ref)=>{const o=A.it[id];A.it._b={a:o.a,s:o.s,bayang:1,...slot(ref,rel)};sinkron()};
function bAjaib(x){ulang();const [,w,en,idn,id,rel,ref,rels,refs]=x;bayangan(id,rel,ref);A.sibuk=true;panel({siapa:w,en,id:idn,ajak:'✨ Pilih kata yang cocok dengan bayangan, lalu tekan Go!'});
  papanAjaib(id,rels,refs,(r,f,ok,s)=>{if(ok&&r===rel&&f===ref){delete A.it._b;sinkron();bicara(s,'me');$('#akt').innerHTML=`<div class="strip"><span class="lub isi">${s}</span></div>`;benar('tempat',x)}else if(!ok)salah(`Wah, <b>${r} ${namaB(f)}</b> (${HID[r]}) tidak bisa. Coba kata lain!`);else{bicara(s,'me');salah(`Lihat! ${s.replace(r,`<b>${r}</b>`)} (${HID[r]}). Bayangannya di tempat lain.`);if(C.s1>1)document.querySelectorAll('.kp small').forEach(q=>q.hidden=false)}})}
function bSusun(x){ulang();const [,w,ajak,kal,idn,ex,f]=x,tk=kal.split(' ');let K=kocok([...tk,...ex]).map((t,n)=>({t,n,p:0})),J=[],usai=false;
  panel({siapa:w,ajak:`${ajak}<br><span class="soft">Susun katanya menjadi kalimat${ajak.includes('“')?'.':`: “${idn}”`}</span>`});
  const gb=()=>{$('#akt').innerHTML=`<div class="strip kal">${J.map((k,n)=>`<button class="kp on ${k.ok?'ya':''}" data-h="${n}">${k.t}</button>`).join('')}${'<i></i>'.repeat(tk.length-J.length)}</div><div class="kepl"><div>${K.map(k=>`<button class="kp ${C.s1>1&&!J.includes(k)&&k.t===tk[J.length]?'bntu':''}" data-k="${k.n}" ${J.includes(k)?'disabled':''}>${k.t}</button>`).join('')}</div></div>`;if(usai)return;
    document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=K[+b.dataset.k];sfx('kertas');J.push(k);if(J.length===tk.length)cek();else{bicara(k.t,'pip');gb()}});
    document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const n=+b.dataset.h;if(J[n].ok)return;sfx('tap');J.splice(n,1);gb()})};
  const cek=()=>{let n=0;while(n<tk.length&&J[n].t===tk[n])n++;if(n===tk.length){usai=true;J.forEach(k=>k.ok=1);gb();document.querySelectorAll('#akt .kepl').forEach(q=>q.remove());bicara(kal,w);benar('susun',x,f)}else{J=J.slice(0,n);J.forEach(k=>k.ok=1);salah(n?'Bagian depan sudah benar. Lanjutkan dengan kata yang lain!':`Kalimat dimulai dengan huruf besar. Coba lagi!`);gb()}};gb()}
function bHitung(x){ulang();const [,w,en,idn,n,op,kal,ki]=x;panel({siapa:w,en,id:idn,ajak:'Satu baris penuh berisi 10.',isi:`<div class="ops">${opsi(op.map(q=>[angka(q)]),o=>o[0])}</div>`});
  on('.op',b=>{if(b.disabled)return;const k=op[+b.dataset.n];if(k===n){document.querySelectorAll('.op').forEach(q=>{q.disabled=true;if(q!==b)q.classList.add('pdr')});b.classList.add('ya');bicara(kal,w);benar('hitung',x,null,`<b>${kal}</b> ${ki}`)}else{b.disabled=true;b.classList.add('tdk');const d=n/10|0,s=n%10;salah(`<b>${angka(k)}</b> itu ${k}. Hitung lagi: ${d} baris penuh${s?` dan ${s} lagi`:''}.`)}})}
function bDengar(x){ulang();const [,w,en,idn,gb,pt]=x;panel({siapa:w,en,id:idn,sembunyi:1,ajak:pt||'Pilih gambar yang cocok.',isi:`<div class="gbs">${opsi(gb,o=>ikon(o))}</div>`});
  on('.op',b=>{if(b.disabled)return;if(b.dataset.n==='0'){buka_();document.querySelectorAll('.op').forEach(q=>{q.disabled=true;if(q!==b)q.classList.add('pdr')});b.classList.add('ya');benar('dengar',x,null,`<b>${pick(PUJI)}</b> ${isi_(idn)}`)}else{b.disabled=true;b.classList.add('tdk');salah('Belum tepat. Dengarkan sekali lagi, atau tekan 🐢 supaya lebih pelan.');if(C.s1>1)buka_();bicara(isi_(en),w,1)}})}

// ---------- halaman buku ----------
function halaman(i,j,baru){const B=BAB[i],e=B.ep[j],k=i*4+j;mood(baru?'menang':B.mood);kepala('My Storybook',()=>baru?keluarHal(i,j):pindah(()=>buku_(i)));let main=0;
  app.innerHTML=`<div class="bk">${latarK(e.sc.bg)}<div class="lbr"><div class="kiri"><div class="ilu">${svg('0 0 1000 560',`${LATAR[e.sc.bg==='dark'?'classroom':e.sc.bg]()}`,'class="lt" preserveAspectRatio="xMidYMax slice"')}<span class="g1">${gbr(e.hal)}</span><span class="g2">${utuh(aku_('tawa'))}</span></div><p class="no">page ${angka(k+1)}</p></div>
   <div class="kanan"><h2>${e.t}</h2><div class="teks" id="tks">${e.st.map(([a,b],n)=>`<p data-n="${n}">${kata(a)}<small ${S.arti?'':'hidden'}>${b}</small></p>`).join('')}</div><div class="row"><button class="btn y s" id="bc">🔊 Bacakan</button><button class="btn w s" id="ar">Arti</button>${baru?'<button class="btn g s" id="qz">Jawab 2 pertanyaan ▶</button>':''}</div><div id="tny"></div></div></div>
   ${baru?'':`<div class="nav"><button class="btn w s" id="pv" ${cariHal(k,-1)<0?'disabled':''}>◀ Sebelumnya</button><button class="btn w s" id="nv" ${cariHal(k,1)<0?'disabled':''}>Berikutnya ▶</button></div>`}</div>`;
  const P=()=>document.querySelectorAll('#tks p'),berhenti=()=>{main=0;diam();P().forEach(p=>p.classList.remove('kini'));$('#bc').textContent='🔊 Bacakan'};
  const g=GEN,baca=n=>{if(g!==GEN||!main)return;P().forEach((p,q)=>p.classList.toggle('kini',q===n));if(n>=e.st.length){main=0;$('#bc').textContent='🔊 Bacakan lagi';catat('baca');save();return}P()[n].scrollIntoView({block:'nearest'});bicara(e.st[n][0],'pip',0,()=>setTimeout(()=>baca(n+1),250))};
  const putar=()=>{main=1;$('#bc').textContent='⏹ Berhenti';baca(0)};on('#bc',()=>main?berhenti():putar());
  P().forEach((p,n)=>p.addEventListener('click',()=>{if(!main)bicara(e.st[n][0],'pip')}));
  on('#ar',()=>{const s=document.querySelectorAll('#tks small'),h=!s[0].hidden;s.forEach(q=>q.hidden=h)});
  on('#pv',()=>{const q=cariHal(k,-1);pindah(()=>halaman(q/4|0,q%4))});on('#nv',()=>{const q=cariHal(k,1);pindah(()=>halaman(q/4|0,q%4))});
  on('#qz',()=>{berhenti();$('#qz').remove();tanya(0)});if(baru){sfx('kotak');nanti(putar,700)}
  function tanya(n){if(n>=e.q.length)return selesai(i,j);const [q,qi,op]=e.q[n];C.s1=0;$('#tny').innerHTML=`<div class="tnb"><p class="en">${n+1}. ${kata(q)}</p><p class="idn" ${S.arti?'':'hidden'}>${qi}</p><div class="ops">${opsi(op.map(o=>[o]),o=>o[0])}</div></div>`;$('#tny').scrollIntoView({block:'end',behavior:'smooth'});bicara(q,'pip');
    on('#tny .op',b=>{if(b.disabled)return;if(b.dataset.n==='0'){b.classList.add('ya');document.querySelectorAll('#tny .op').forEach(o=>o.disabled=true);sfx('ok');nilai('baca',!C.s1);nanti(()=>tanya(n+1),900)}else{b.disabled=true;b.classList.add('tdk');sfx('no');C.salah++;C.s1++;$('#tny .idn').hidden=false;toast('Belum tepat. Baca lagi ceritanya, ya.')}})}}
const cariHal=(k,d)=>{for(let q=k+d;q>=0&&q<24;q+=d)if(bt(q/4|0,q%4))return q;return -1};
const keluarHal=(i,j)=>C&&C.e===BAB[i].ep[j]?keluar():pindah(peta);
function selesai(i,j){const b=C.salah<=1?3:C.salah<=4?2:1,lama=bt(i,j),bk=i<5&&babBuka(i+1),d=(lama?4:10)+Math.max(0,b-lama)*4,t=[];S.ep[i+'-'+j]=Math.max(lama,b);
  if(i<5&&!bk&&babBuka(i+1))t.push(`🎈 ${BAB[i+1].n} sekarang terbuka!`);if(!lama&&tot()===24)t.push('📖 Buku ceritamu lengkap, 24 halaman! Kamu hebat!');
  stat().cerita++;catat('cerita');poin(d);save();diam();sfx('menang');confetti();
  modal(`<div class="tk2">${utuh(aku_('tawa'))}</div><h2>${lama?'Selesai lagi!':'Halaman baru untuk bukumu!'}</h2><div class="stars">${bint(b)}</div><p>Kamu sudah mengumpulkan ${tot()} dari 24 halaman.</p><p><b>+${d} 🎈</b></p>${t.map(q=>`<p><b>${q}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="df">Daftar cerita</button>${j<3?'<button class="btn g" id="nx2">Cerita berikutnya ▶</button>':'<button class="btn g" id="pt">Kembali ke peta</button>'}</div>`);
  on('#df',()=>pindah(()=>daftar(i)));on('#nx2',()=>mulai(i,j+1));on('#pt',()=>pindah(peta))}
function buku_(){mood('malam');kepala('Buku Ceritaku',()=>pindah(peta));
  app.innerHTML=`<div class="page"><p class="soft">${tot()?'Ketuk halaman untuk membaca dan mendengarkan ceritanya lagi.':'Bukumu masih kosong. Selesaikan cerita pertama di Hello Harbour untuk mendapat halaman.'}</p>${BAB.map((b,i)=>`<h3>${b.n}</h3><div class="alb hal">${b.ep.map((e,j)=>bt(i,j)?`<button data-h="${i}-${j}">${gbr(e.hal)}${e.t}</button>`:`<div class="no">?<br><span>Belum ada</span></div>`).join('')}</div>`).join('')}</div>`;
  on('[data-h]',b=>{const [i,j]=b.dataset.h.split('-').map(Number);pindah(()=>halaman(i,j))})}

// ---------- Ngobrol ----------
const titik=(n,h)=>`<div class="ttk" aria-label="Soal ${Math.min(n,h.length+1)} dari ${n}">${[...Array(n)].map((_,i)=>`<i class="${i<h.length?(h[i]?'on':'sk'):''}"></i>`).join('')}</div>`;
function tamat(id,b,n,lagi){const d=3+b;stat().main++;catat(id);poin(d);save();diam();sfx('menang');if(b>=n*.7)confetti();modal(`<div class="tk2">${utuh(aku_('tawa'))}</div><h2>${b===n?'Perfect!':'Good job!'}</h2><p>${b} dari ${n} benar pada percobaan pertama.</p><p><b>+${d} 🎈</b></p><div class="row mid"><button class="btn w" id="pt">Kembali ke peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#pt',()=>pindah(peta));on('#lg',()=>pindah(lagi))}
function ngobrol(){mood('desa');kepala('Ngobrol',()=>pindah(peta));const O=Object.keys(ORG).filter(k=>k!=='pip');
  app.innerHTML=`<div class="page"><h2>Mau ngobrol dengan siapa?</h2><p class="soft">Temanmu bertanya dalam bahasa Inggris. Pilih jawaban yang nyambung!</p><div class="alb tmn">${O.map(k=>`<button data-o="${k}">${utuh(tokoh(ORG[k][1],'tawa',{aks:ORG[k][3]}))}${ORG[k][0]}</button>`).join('')}</div></div>`;on('[data-o]',b=>{const w=b.dataset.o;pindah(()=>obrol(w))})}
function obrol(w){const N=6,Q=kocok(NGOBROL).slice(0,N),h=[];kepala(`Ngobrol dengan ${ORG[w][0]}`,()=>pindah(ngobrol));
  app.innerHTML=`<div class="obr">${latarK('garden')}<div class="oi"><div class="ork"><span data-tk="${w}" id="ok1"></span>${'<div id="tt1"></div>'}</div><div class="cht" id="cht"></div></div></div>`;const mk=m=>{$('#ok1').innerHTML=utuh(tokoh(ORG[w][1],m,{aks:ORG[w][3]}))};
  const soal=()=>{$('#tt1').innerHTML=titik(N,h);if(h.length>=N)return nanti(()=>tamat('ngobrol',h.filter(Boolean).length,N,()=>obrol(w)),500);const [q,qi,op]=Q[h.length];let s=0;mk('biasa');
    $('#cht').innerHTML=`<div class="gel">${kata(q)}<p class="idn" id="idn" ${S.arti?'':'hidden'}>${qi}</p></div><div class="row"><button class="btn w s" id="sp">🔊 Lagi</button><button class="btn w s" id="pl">🐢 Pelan</button><button class="btn w s" id="ar">Arti</button></div><div class="ops kol">${opsi(op.map(o=>[o]),o=>isi_(o[0]))}</div><div class="bls" id="bls"></div>`;bicara(q,w);on('#sp',()=>bicara(q,w));on('#pl',()=>bicara(q,w,1));on('#ar',()=>{$('#idn').hidden=!$('#idn').hidden});
    on('.op',b=>{if(b.disabled)return;if(b.dataset.n==='0'){b.classList.add('ya');document.querySelectorAll('.op').forEach(o=>{o.disabled=true;if(o!==b)o.classList.add('pdr')});mk('tawa');sfx('ok');h.push(!s);nilai('jawab',!s);$('#tt1').innerHTML=titik(N,h);const g=GEN;let l=0;const nx=()=>{if(l++||g!==GEN)return;soal()};bicara(isi_(op[0]),'me',0,()=>setTimeout(nx,500))}else{b.disabled=true;b.classList.add('tdk');s++;mk('heran');sfx('no');$('#idn').hidden=false;balas(`${ORG[w][0]} bingung. Baca lagi pertanyaannya.`,0)}})};soal()}

// ---------- Kalimat Ajaib ----------
const TAMAN={garden:{it:{tree:['tree',330],table:['table',520],box:['box',710]},n:'Taman'},bedroom:{it:{bed:['bed',360],chair:['chair@1.1',570],box:['box',715]},n:'Kamar'},classroom:{it:{shelf:['shelf',300],table:['table',510],bag:['bag@1.1',710]},n:'Kelas'}};
const MAINAN={luna:'luna@.72',ball:'ball',hat:'hat',kiki:'t:kiki@.55',key:'key',apple:'apple',flower:'flower'};
function ajaib(){mood('kantin');kepala('Kalimat Ajaib',()=>pindah(peta));app.innerHTML=`<div class="page"><h2>Kata-katamu menggerakkan gambar!</h2><p class="soft">Susun kalimat, tekan Go!, lalu lihat apa yang terjadi.</p><div class="dua"><button class="bsr" id="tn"><span>${ikon('box')}</span><b>Tantangan bayangan</b><small>6 bayangan. Pilih kata yang tepat supaya bendanya masuk ke bayangan.</small></button><button class="bsr" id="bb"><span>${ikon('luna')}</span><b>Main bebas</b><small>Buat gambarmu sendiri dengan kalimat apa saja.</small></button></div></div>`;on('#tn',()=>pindah(tantang));on('#bb',()=>pindah(()=>bebas('garden')))}
const kerangka=()=>{app.innerHTML='<div class="crt"><div class="maju" id="mj"></div><div class="stg" id="stg"></div><div class="pnl" id="pnl"></div></div>'};
const RS=['on','in','under','behind','in front of','next to'];
function tantang(){const N=6,h=[];kepala('Tantangan Bayangan',()=>pindah(ajaib));kerangka();let lt=null;const ronde=()=>{$('#mj').innerHTML=titik(N,h);if(h.length>=N)return tamat('ajaib',h.filter(Boolean).length,N,tantang);
    const b=pick(Object.keys(TAMAN).filter(k=>k!==lt));lt=b;bukaAdegan({bg:b,npc:[],it:TAMAN[b].it});const refs=Object.keys(TAMAN[b].it),id=pick(['luna','ball','hat','kiki','apple']);taruh(id,[MAINAN[id],235]);let rel,ref;do{rel=pick(RS);ref=pick(refs)}while(!slot(ref,rel)||(id==='kiki'&&(rel==='in'||rel==='under')));A.it._b={a:A.it[id].a,s:A.it[id].s,bayang:1,...slot(ref,rel)};A.sibuk=true;gambarAdegan();let s=0;const rels=kocok([rel,...kocok(RS.filter(r=>r!==rel)).slice(0,3)]);
    $('#pnl').innerHTML='<div id="akt"></div><div class="bls" id="bls"></div>';papanAjaib(id,rels,kocok(refs),(r,f,ok,k)=>{if(ok&&r===rel&&f===ref){delete A.it._b;sinkron();sfx('ok');h.push(!s);nilai('tempat',!s);document.querySelectorAll('#akt button').forEach(q=>q.disabled=true);balas(`<b>${pick(PUJI)}</b> ${k}`,1);let l=0;const g=GEN;bicara(k,'me',0,()=>setTimeout(()=>{if(!l++&&g===GEN)ronde()},500))}else{s++;sfx('no');balas(ok?`${k.replace(r,`<b>${r}</b>`)} (${HID[r]}). Bayangannya di tempat lain.`:`<b>${r} ${namaB(f)}</b> tidak bisa. Coba kata lain!`,0);if(ok)bicara(k,'me')}})};ronde()}
function bebas(b){kepala('Main Bebas',()=>pindah(ajaib));kerangka();bukaAdegan({bg:b,npc:[],it:TAMAN[b].it});gambarAdegan();let id='luna';$('#pnl').innerHTML=`<div class="tabs pil">${Object.keys(MAINAN).map(k=>`<button data-m="${k}">${ikon(dasar(MAINAN[k]))}</button>`).join('')}<span class="sp"></span>${Object.entries(TAMAN).map(([k,t])=>`<button data-t="${k}" class="${k===b?'on':''}">${t.n}</button>`).join('')}</div><div id="akt"></div><div class="bls" id="bls"></div>`;
  const pl=k=>{id=k;if(!A.it[k])taruh(k,[MAINAN[k],ri(20,150)+60]);sinkron();document.querySelectorAll('[data-m]').forEach(q=>q.classList.toggle('on',q.dataset.m===k));papanAjaib(k,RS,Object.keys(TAMAN[b].it),(r,f,ok,s)=>{if(ok){sfx('benda');bicara(s,'me');balas(`<b>${s}</b>`,1)}else{sfx('no');balas(`<b>${r} ${namaB(f)}</b> (${HID[r]}) tidak bisa. Coba kata lain!`,0)}})};
  on('[data-m]',q=>{pl(q.dataset.m);bicara(namaB(id),'pip')});on('[data-t]',q=>pindah(()=>bebas(q.dataset.t)));pl('luna')}

// ---------- misi, koleksi, tentang aku, orang tua ----------
function halMisi(){mood('peta');const h=misi(),semua=h.ids.every(id=>h.ok[id]);kepala('Misi Harian',()=>pindah(peta));
  app.innerHTML=`<div class="page"><p class="soft">Tiga misi baru setiap hari. Setelah semuanya selesai, buka hadiah utamanya!</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<br><span class="soft">${m.b}</span><div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✓ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 5 🎈</button>`:`<b>${p} dari ${m.n}</b>`}</div>`}).join('')}<div><span class="ic">🎁</span><div class="tx">Hadiah utama<br><span class="soft">15 balon setelah 3 misi selesai</span></div>${h.peti?'<b>✓ Diambil</b>':`<button class="btn s" id="pt" ${semua?'':'disabled'}>Buka</button>`}</div></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=1;poin(5);save();sfx('koin');halMisi()});on('#pt',()=>{h.peti=true;poin(15);save();sfx('kotak');confetti();halMisi()})}
function koleksi(tab){mood('peta');kepala('Koleksi',()=>pindah(peta));const kt=Object.keys(S.kata).filter(k=>KAMUS[k]).sort((a,b)=>a.localeCompare(b));
  app.innerHTML=`<div class="page"><div class="tabs"><button data-t="st" class="${tab==='st'?'on':''}">Stiker ${S.st.length} dari ${STIKER.length}</button><button data-t="kt" class="${tab==='kt'?'on':''}">Kamusku ${kt.length} kata</button></div>${tab==='st'?`<div class="row"><button class="btn y" id="bl" ${S.st.length>=STIKER.length?'disabled':''}>🎁 Buka kado (20 🎈)</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${SETST.map(([,n,id],i)=>`<h3>${n}s <span class="soft">(${id})</span></h3><div class="alb">${STIKER.map((s,k)=>[s,k]).filter(([s])=>s.s===i).map(([s,k])=>S.st.includes(k)?`<button data-s="${k}" class="c${i}">${utuh(tokoh(s.j,'tawa',{aks:s.a}))}${s.n}</button>`:`<div class="no"><span class="sil">${utuh(tokoh(s.j,'biasa',{aks:s.a}))}</span>Belum ada</div>`).join('')}</div>`).join('')}`:kt.length?`<p class="soft">Kata yang pernah kamu ketuk. Ketuk untuk mendengarkan lagi.</p><div class="kms">${kt.map(k=>`<button data-w="${k}"><b>${k}</b>${KAMUS[k]}</button>`).join('')}</div>`:'<p class="soft">Kamusmu masih kosong. Ketuk kata bahasa Inggris di dalam cerita untuk melihat artinya dan menyimpannya di sini.</p>'}</div>`;
  on('[data-t]',b=>pindah(()=>koleksi(b.dataset.t)));on('[data-w]',b=>bicara(b.dataset.w,'pip',1));on('[data-s]',b=>{const s=STIKER[+b.dataset.s];toast(`<b>${s.n}</b>`);bicara(s.n,'pip')});
  on('#bl',()=>{if(S.poin<20)return toast(`Balonmu kurang ${20-S.poin}. Mainkan satu cerita lagi, ya!`);const k=pick(STIKER.map((_,k)=>k).filter(k=>!S.st.includes(k))),s=STIKER[k];poin(-20);S.st.push(k);save();sfx('kotak');confetti();modal(`<div class="tk2 bsar">${utuh(tokoh(s.j,'tawa',{aks:s.a}))}</div><h2>${s.n}</h2><p>Stiker baru!</p><div class="row mid"><button class="btn g" id="tt">Hore!</button></div>`);bicara(s.n,'pip');on('#tt',()=>{tutup();koleksi('st')})})}
const rias=()=>`<h3>Siapa namamu?</h3><input id="nm" class="inp" maxlength="12" value="${S.nama}" placeholder="Nama panggilan" autocomplete="off" autocapitalize="words" spellcheck="false"><h3>Umurmu</h3><div class="tabs">${[6,7,8,9,10,11,12].map(n=>`<button data-u="${n}" class="${S.umur===n?'on':''}">${n}</button>`).join('')}</div><h3>Pilih tokohmu</h3><div class="alb tk4">${AKUS.map((j,n)=>`<button data-k="${n}" class="${S.tk===n?'on':''}">${utuh(tokoh(j,'tawa',{syal:SYAL[S.sy]}))}${NJ[j]}</button>`).join('')}</div><h3>Warna syal</h3><div class="warna">${SYAL.map((c,n)=>`<button data-y="${n}" aria-label="Warna ${n+1}" class="${S.sy===n?'on':''}" style="background:${c}"></button>`).join('')}</div>`;
function pasangRias(lagi){const nm=$('#nm');nm.oninput=()=>{S.nama=nm.value.replace(/[^\p{L} ]/gu,'').trim().slice(0,12);save()};on('[data-u]',b=>{S.umur=+b.dataset.u;save();lagi()});on('[data-k]',b=>{S.tk=+b.dataset.k;save();lagi()});on('[data-y]',b=>{S.sy=+b.dataset.y;save();lagi()})}
function aku(){mood('peta');kepala('Tentang Aku',()=>pindah(peta));const y=$('.page')?$('.page').scrollTop:0;app.innerHTML=`<div class="page">${rias()}<div class="row" style="margin-top:28px"><button class="btn w s" id="ot">Halaman orang tua</button></div></div>`;$('.page').scrollTop=y;pasangRias(aku);on('#ot',()=>pindah(ortu))}
function awal(){const y=$('.awl')?$('.awl').scrollTop:0;mood('peta');kepala('Petualangan Bahasa Inggris');app.innerHTML=`<div class="page awl"><div class="sapa"><span>${utuh(tokoh('parrot','tawa'))}</span><div><h2>Hello! I am Pip.</h2><p>Angin menerbangkan 24 halaman buku ceritaku ke enam pulau. Maukah kamu membantuku mencarinya?</p></div></div>${rias()}<div class="row" style="margin-top:26px"><button class="btn g" id="go">Let's go! ▶</button></div></div>`;$('.awl').scrollTop=y;pasangRias(awal);on('#go',()=>{S.mulai=1;save();pindah(peta)})}
const KEM={jawab:['Percakapan','memilih jawaban yang nyambung'],dengar:['Mendengarkan','memilih gambar dari suara'],ikut:['Mengikuti petunjuk','menemukan benda yang disebut'],tempat:['Letak benda','in, on, under, behind, next to, in front of'],susun:['Menyusun kalimat','urutan kata bahasa Inggris'],hitung:['Angka 20 sampai 50','there are … books'],baca:['Memahami cerita','pertanyaan di akhir halaman']};
function ortu(){kepala('Halaman Orang Tua',()=>pindah(aku));
  app.innerHTML=`<div class="page"><div class="stat"><div><b>${tot()} dari 24</b>halaman cerita</div><div><b>${Object.keys(S.kata).length}</b>kata di kamus</div><div><b>${S.st.length}</b>stiker</div></div>
  <h3>Kemampuan</h3><p class="soft">Angka menunjukkan jawaban yang benar pada percobaan pertama.</p><div class="misi" style="margin-top:8px">${Object.entries(KEM).map(([k,[n,d]])=>{const [a,b]=S.kem[k]||[0,0];return `<div><div class="tx">${n}<br><span class="soft">${d}</span><div class="bar"><i style="width:${b?100*a/b:0}%"></i></div></div><b>${b?`${a} dari ${b}`:'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Cara mendampingi</h3><p>Ajak anak menirukan kalimat setelah tokohnya berbicara. Tombol 🐢 membacakan lebih pelan, dan tombol Arti menampilkan terjemahan. Setelah bermain, coba tanya di rumah: “Where is the ball?” atau “What do you drink?”</p>
  <h3>Materi</h3><p>Pulau 1 mengulang sapaan dan kesukaan dari semester 1. Pulau 2 sampai 6 mengikuti topik Unit 6 sampai 10 buku My Next Words kelas 3: ruangan sekolah, letak benda, kegiatan sehari-hari, keadaan kelas, dan angka 21 sampai 50. Ceritanya dibuat khusus untuk game ini, bukan disalin dari buku.</p>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>x.cerita+x.main).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.cerita} cerita, ${x.main} permainan</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn w s" id="at">${S.arti?'Sembunyikan arti sampai ditekan':'Selalu tampilkan arti'}</button><button class="btn w s" id="bk2">${S.buka?'Kunci kembali sesuai urutan':'Buka semua pulau'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div>
  <p class="soft" style="margin-top:12px">${ADA?'Suara memakai pembaca teks bahasa Inggris bawaan perangkat.':'Perangkat ini tidak punya pembaca teks, jadi cerita tampil tanpa suara.'} Nama dan kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#at',()=>{S.arti=!S.arti;save();ortu();toast(S.arti?'Arti selalu tampil.':'Arti tampil saat tombolnya ditekan.')});on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua pulau terbuka.':'Pulau mengikuti urutan lagi.')});
  on('#rs',()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Halaman buku, balon, stiker, dan kamus di game ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if($('#modal').hidden&&peta1)layar()}},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
layar=S.mulai?peta:awal;layar();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
