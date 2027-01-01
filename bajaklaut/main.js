// Mesin permainan: simpanan, alat bantu layar, tombol angka, dan semua jenis permainan.
const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-bajaklaut-v1';
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={koin:0,lv:{},st:[],bisa:{},hist:{},har:null,cap:0,kp:{kulit:1,rambut:0,c:0},kpl:{l:0,y:0,b:0,h:0},punya:{l:[0],y:[0],b:[0,1],h:[0]},teman:-1,best:0,peti:'',mutiara:0,buka:false,tamat:false,baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},P=null,Q=null;
const nanti=(f,ms)=>{const g=GEN;setTimeout(()=>{if(g===GEN)f()},ms)};
function pindah(f){GEN++;P=null;Q=null;tutup();if('speechSynthesis' in window)speechSynthesis.cancel();layar=f;f()}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2800)}
function confetti(){const e=['🪙','💎','✨','⭐','🎉'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,c=''){$('#modal').innerHTML=`<div class="win ${c}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const bint=(n,k=3)=>`<span class="bt"><b>${'★'.repeat(n)}</b>${'★'.repeat(k-n)}</span>`;
const gerak=(e,k,o)=>e?.animate&&e.animate(k,o);
const stat=()=>S.hist[hari()]=S.hist[hari()]||{ok:0,no:0,henti:0};
const bin=(sk,ok)=>{const v=S.bisa[sk]=S.bisa[sk]||[0,0];v[ok?0:1]++;if(v[0]+v[1]>16){v[0]*=.75;v[1]*=.75}};
const lancar=sk=>{const v=S.bisa[sk];return v?v[0]/(v[0]+v[1]):null};
function koin(n){S.koin+=n;const k=$('#kn');if(k)k.textContent=S.koin}
// gambar kapal lengkap dengan kapten dan teman
const kapalku=(o=S.kpl,t=S.teman)=>kapal(o,`<g transform="translate(40 78) scale(.68)">${kaptenI(S.kp)}</g>${t>=0?`<g transform="translate(196 128) scale(.58)">${awakI(AWAK[t])}</g>`:''}`);

// ---------- misi harian ----------
function misi(){const d=hari();if(!S.har||S.har.d!==d){let n=0;for(const c of d)n=(n*31+c.charCodeAt(0))>>>0;
    S.har={d,ids:[['benar','henti'][n%2],['susun','bagi'][(n>>>1)%2],['harian','lepas','latih','bintang'][(n>>>3)%4]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,m.max?Math.max(old,n):old+n);if(old<m.n&&h.p[id]>=m.n)toast('Misi selesai! '+m.t)}

// ---------- kepala dan musik ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Koin"><i class="koin"></i><span id="kn">${S.koin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function setMusik(){const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut perjalanan'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><div class="row mid"><button class="btn g" id="tt">Selesai</button></div>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- kertas coretan ----------
const CORET=`<div class="coret"><canvas aria-label="Kertas coretan"></canvas><span>✏️ Kertas coretan</span><button class="hps">Hapus</button></div>`;
function pasangCoret(){const c=$('.coret canvas');if(!c)return;const k=c.getContext('2d');let dn=false,x,y;
  const uk=()=>{const r=c.getBoundingClientRect();if(!r.width)return;c.width=r.width*2;c.height=r.height*2;k.scale(2,2);k.lineWidth=4;k.lineCap='round';k.strokeStyle='#2767b8'};uk();
  const pos=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  c.onpointerdown=e=>{dn=true;[x,y]=pos(e);try{c.setPointerCapture(e.pointerId)}catch(_){}$('.coret span').hidden=true;k.beginPath();k.moveTo(x,y);k.lineTo(x+.1,y);k.stroke()};
  c.onpointermove=e=>{if(!dn)return;const [a,b]=pos(e);k.beginPath();k.moveTo(x,y);k.lineTo(a,b);k.stroke();x=a;y=b};c.onpointerup=c.onpointercancel=()=>dn=false;
  $('.coret .hps').onclick=()=>{k.clearRect(0,0,c.width,c.height);$('.coret span').hidden=false}}

// ---------- pertanyaan ----------
// s: langkah; o: {kiri(inp), benar(pertama), salah(), lanjut(pertama), tombol, bawah}
function tanya(s,o){Q={s,o,inp:'',coba:0,sibuk:false};const k=o.kiri?.('');
  $('#pn').innerHTML=`<div class="tny ${k?'ada':''}">${k?`<div class="kir" id="kr">${k}</div>`:''}<div class="tgh"><div class="q" id="q">${s.q}</div>${s.sub?`<div class="sub">${s.sub}</div>`:''}<div id="hl"></div>${o.bawah||''}</div><div id="jw"></div></div>`;$('#pn').scrollTop=0;
  const J=$('#jw');
  if(s.ui==='opsi'){J.className='opsi';J.innerHTML=s.opts.map(x=>`<button data-v="${x}">${x}</button>`).join('');J.querySelectorAll('button').forEach(b=>b.onclick=()=>jawab(b.dataset.v,b))}
  else{J.className='keys';J.innerHTML=[1,2,3,4,5,6,7,8,9,'⌫',0,o.tombol||'Jawab'].map((k,i)=>`<button data-k="${i===9?'del':i===11?'ok':k}" class="${i===9?'del':i===11?'go':''}" ${i===9?'aria-label="Hapus"':''}>${k}</button>`).join('');J.querySelectorAll('button').forEach(b=>b.onclick=()=>tekan(b.dataset.k))}
  pasangCoret()}
function tekan(k){if(!Q||Q.sibuk||!$('#modal').hidden||!$('#jw')?.classList.contains('keys'))return;if(k==='ok'){if(Q.inp)jawab(Q.inp);return}
  sfx('tap');Q.inp=k==='del'?Q.inp.slice(0,-1):(Q.inp+k).slice(0,4);tulis()}
function tulis(){const e=$('#q .slot');if(e){e.textContent=Q.inp||'?';e.classList.toggle('isi',!!Q.inp)}else if($('#kr')&&Q.o.kiri)$('#kr').innerHTML=Q.o.kiri(Q.inp)}
addEventListener('keydown',e=>{if(!Q)return;if(/^\d$/.test(e.key))tekan(e.key);else if(e.key==='Backspace')tekan('del');else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')tekan('ok')});
function bantuan(h,akhir,f){const e=$('#hl');if(!e)return;e.innerHTML=`<div class="help ${akhir?'akhir':''}"><button class="suara" aria-label="Bacakan">🔊</button><div>${h}</div>${akhir?'<button class="btn g s" id="ph">Aku paham!</button>':''}</div>`;e.querySelector('.suara').onclick=()=>baca(h);if(akhir)on('#ph',f);e.scrollIntoView({block:'nearest'})}
function jawab(v,btn){if(!Q||Q.sibuk)return;const {s,o}=Q,ok=String(v)===String(s.ans),h=stat(),pertama=Q.coba===0;
  if(ok){Q.sibuk=true;h.ok++;catat('benar');btn?.classList.add('ok');const e=$('#q .slot');if(e){e.textContent=v;e.classList.add('ok')}$('#kr .now')&&document.querySelectorAll('#kr .now,#kr .car.hi').forEach(x=>x.classList.add('ok'));
    o.benar(pertama);save();nanti(()=>o.lanjut(pertama,false),s.say?1500:o.jeda||1050);return}
  Q.coba++;h.no++;if(P)P.miss++;sfx('no');o.salah?.();save();
  if(Q.coba===1){if(btn){btn.classList.add('bad');btn.disabled=true}else{Q.sibuk=true;const q=Q,e=$('#q .slot')||$('#kr .col');gerak(e,[{transform:'none'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],{duration:260,iterations:2});nanti(()=>{if(Q!==q)return;Q.sibuk=false;Q.inp='';tulis()},450)}bantuan(s.h1)}
  else{Q.sibuk=true;document.querySelectorAll('#jw button').forEach(b=>{b.disabled=true;if(b.dataset.v===String(s.ans))b.classList.add('ok')});Q.inp=String(s.ans);tulis();$('#q .slot')?.classList.add('ok');bantuan(s.h2,true,()=>o.lanjut(false,true))}}

// ---------- kerangka permainan ----------
const berhenti=k=>()=>{modal(`<h2>Berhenti dulu?</h2><p>Perhentian ini akan diulang dari awal nanti.</p><div class="row mid"><button class="btn w" id="ya">Ya, keluar</button><button class="btn g" id="tdk">Lanjut main</button></div>`);on('#ya',k);on('#tdk',tutup)};
function mulai(c){P={miss:0,done:0,koin:0,lkh:0,ulang:0,...c};mood(c.lagu||'teluk');kepala(c.judul,berhenti(c.kembali));({kemudi,tukar,bagi,bagi10,gali,botol:gBotol,petak,meriam,bos:meriam})[c.jenis](P)}
const pips=()=>{const e=$('#pp');if(e)e.innerHTML=[...Array(P.q)].map((_,i)=>`<i class="${i<P.done?'on':''}"></i>`).join('')};
const PIP='<div class="pips" id="pp"></div>';
function beres(sk,ok){P.done++;P.koin++;koin(1);bin(sk,ok);if(['tanpa','simpan','ratus','dua'].includes(sk))catat('susun');if(['bagi','sisa','bagipul'].includes(sk))catat('bagi');pips();save()}
function tuntas(){const p=P,r=p.miss/Math.max(1,p.lkh),s=p.miss<=1||r<=.12?3:r<=.35?2:1;P=null;Q=null;p.selesai(s,p)}
const papanDek=(kls,isi)=>{app.innerHTML=`<div class="dek ${kls}"><div class="papan">${PIP}<div class="ppn" id="pa">${isi}</div></div><div class="panel sisi" id="pn"></div></div>`;pips()};
const kata=(t,host='#stg',x=50)=>{const h=$(host);if(!h)return;const k=document.createElement('div');k.className='kata';k.textContent=t;k.style.left=x+'%';h.appendChild(k);gerak(k,[{transform:'translateX(-50%) scale(.6)',opacity:0},{transform:'translateX(-50%) scale(1.08)',opacity:1,offset:.2},{transform:'translateX(-50%) translateY(-16px)',opacity:1,offset:.85},{transform:'translateX(-50%) translateY(-24px)',opacity:0}],{duration:1350,fill:'forwards'});setTimeout(()=>k.remove(),1300)};
const puji=()=>pick(['Hebat!','Tepat!','Keren!','Mantap!','Betul!','Jagoan!']);
function daftar(buat,n,g){const seen=new Set();return [...Array(n)].map((_,i)=>{let q,k=0;do q=buat(g[i%g.length]);while(seen.has(q.key||q.t)&&k++<40);seen.add(q.key||q.t);q.g=g[i%g.length];return q})}

// ---------- meriam jeli dan penguasa laut ----------
function meriam(p){const qs=daftar(soal,p.q,p.g);let qi=0,si=0,bersih=true,gagal=false,warna=0;
  app.innerHTML=`<div class="laga"><div class="stage" id="stg">${langit(p.laut)}${laut(p.laut,0)}<div class="akt kp" id="kp">${kapalku()}</div><div class="akt ms ${p.bos!=null?'besar':''}" id="ms"><div class="ayun">${p.bos!=null?bos(p.bos):rakit(p.aw)}</div></div>${laut(p.laut,1)}${laut(p.laut,2)}${PIP}</div><div class="panel" id="pn"></div></div>`;pips();
  const pecah=(q,i)=>{const [a,b,x,y]=q.pecah;return `<div class="pecah"><span class="a">${a} ${T2} ${b}</span><span class="${i===0?'on':''}">${x} ${T2} ${b}${i>0?' = '+x/b:''}</span><span class="${i===1?'on':''}">${y} ${T2} ${b}${i>1?' = '+y/b:''}</span></div>`};
  const tampil=()=>{const q=qs[qi],s=q.steps[si];
    tanya(s,{tombol:'Tembak!',kiri:inp=>q.col?kolom(q,si,inp):q.pecah?pecah(q,si):'',benar:()=>{if(q.col)$('#kr').innerHTML=kolom(q,si+1,'',true);tembak(s.say)},salah:()=>{bersih=false;gerak($('#ms'),[{transform:'none'},{transform:'translateY(-20px) rotate(-6deg)'},{transform:'none'}],{duration:420});kata(pick(['Hi hi, meleset!','Hampir!','Coba lagi, ya!']),'#stg',76)},
     lanjut:(_,g)=>{if(g)gagal=true;p.lkh++;si++;if(si<q.steps.length)return tampil();
      beres(q.sk,bersih);if(gagal&&p.ulang<2){p.ulang++;p.q++;const b=soal(q.g);b.g=q.g;qs.push(b);pips();toast('Kita coba satu lagi yang mirip, ya!')}
      qi++;si=0;bersih=true;gagal=false;if(qi<qs.length)tampil();else{$('#ms .ayun').innerHTML=p.bos!=null?bos(p.bos,true):rakit(p.aw);tuntas()}}})};
  const tembak=say=>{sfx('tembak');kata(say||puji());const st=$('#stg').getBoundingClientRect(),a=$('#kp').getBoundingClientRect(),b=$('#ms').getBoundingClientRect(),c=JELI[warna++%JELI.length];
    gerak($('#kp'),[{transform:'none'},{transform:'translateX(-12px) rotate(-2deg)'},{transform:'none'}],{duration:320});
    const pl=document.createElement('div');pl.className='jeli';pl.style.background=c;$('#stg').appendChild(pl);const x0=a.right-st.left-a.width*.14,y0=a.top-st.top+a.height*.6,tx=.28+Math.random()*.42,ty=.3+Math.random()*.34,x1=b.left-st.left+b.width*tx,y1=b.top-st.top+b.height*ty;
    const pts=[...Array(9)].map((_,i)=>{const t=i/8;return {transform:`translate(${x0+(x1-x0)*t}px,${y0+(y1-y0)*t-Math.sin(Math.PI*t)*st.height*.28}px) scale(${.7+t*.6})`}});gerak(pl,pts,{duration:460,fill:'forwards'});
    nanti(()=>{pl.remove();const m=$('#ms .ayun');if(!m)return;sfx('splat');const d=document.createElement('div');d.className='splat';d.innerHTML=splat(c);d.style.cssText=`left:${tx*100}%;top:${ty*100}%`;m.appendChild(d);gerak(d,[{transform:'translate(-50%,-50%) scale(.2)'},{transform:'translate(-50%,-50%) scale(1.25)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:240});const sp=m.querySelectorAll('.splat');if(sp.length>9)sp[0].remove();
      gerak($('#ms'),[{transform:'none'},{transform:'translateX(20px) rotate(6deg)'},{transform:'translateX(-8px) rotate(-3deg)'},{transform:'none'}],{duration:380})},450)};
  tampil()}

// ---------- kemudi ----------
function gerbang(j){const s=pendek(j);if(['kali','puluhan','bagi'].includes(j)&&Math.random()<.4){const L=[s];let n=0;while(L.length<3&&n++<60){const x=pendek(j);if(!L.some(y=>y.ans===x.ans))L.push(x)}
    if(L.length===3)return {sk:s.sk,t:`hasilnya ${s.ans}`,sub:'Cari gerbang yang',benar:s.t,opsi:shuffle(L.map(x=>x.t)),h1:`Hitung satu per satu. ${s.sk==='bagi'?`Ingat, ${T2} itu kebalikan dari ${X}.`:''} Mana yang hasilnya ${s.ans}?`,h2:`${s.t} = <b>${s.ans}</b>`}}
  return {sk:s.sk,t:`${s.t} = …`,sub:'Lewati gerbang',benar:s.ans,opsi:shuffle([s.ans,...shuffle(s.w).slice(0,2)]),h1:s.h1,h2:s.h2}}
function kemudi(p){const lepas=p.lepas;let n=0,jalur=1,hati=3,mil=0,akhir='';
  app.innerHTML=`<div class="kmd" style="--a:${LT[p.laut][2]};--b:${LT[p.laut][4]}"><div class="riak"></div><div class="papanq"><small id="ks"></small><b id="kq"></b></div>${lepas?'<div class="nyawa" id="nw"></div>':PIP}<div class="brs" id="br"></div><div class="nkh" id="nk">${kapalAtas(S.kpl)}<div class="buih"></div></div><div class="kbt" id="hl"></div></div>`;if(!lepas)pips();
  const info=()=>{if(lepas)$('#nw').innerHTML=`<span>${'❤️'.repeat(hati)}${'🤍'.repeat(3-hati)}</span><b>${mil} mil</b>`};info();
  const baris=()=>{let g,k=0;do g=gerbang(lepas?pick(p.g):p.g[n%p.g.length]);while(g.t===akhir&&k++<20);akhir=g.t;let coba=0,sibuk=false;$('#hl').innerHTML='';$('#ks').textContent=g.sub;$('#kq').textContent=g.t;const br=$('#br');
    br.innerHTML=g.opsi.map((o,i)=>`<button class="gb" data-v="${o}" data-i="${i}"><span class="pl">${pelampung('#d23b30')}</span><b>${o}</b><span class="pl">${pelampung('#1f8a68')}</span></button>`).join('');gerak(br,[{transform:'translateY(-70%) scale(.7)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'ease-out'});
    br.querySelectorAll('.gb').forEach(b=>b.onclick=()=>{if(sibuk||P!==p)return;sibuk=true;sfx('angkat');jalur=+b.dataset.i;const nk=$('#nk');nk.style.setProperty('--x',jalur);const ok=b.dataset.v===g.benar;
      nanti(()=>{if(ok){stat().ok++;catat('benar');n++;p.lkh++;sfx('ok');b.classList.add('ok');gerak(br,[{transform:'none',opacity:1},{transform:'translateY(115%) scale(1.25)',opacity:1,offset:.8},{transform:'translateY(150%) scale(1.3)',opacity:0}],{duration:900,easing:'ease-in',fill:'forwards'});kata(puji(),'.kmd');
          if(lepas){if(coba===0){mil+=10;p.koinL=(p.koinL||0)+1}bin(g.sk,coba===0);info()}else beres(g.sk,coba===0);
          nanti(()=>{br.getAnimations?.().forEach(a=>a.cancel());if(!lepas&&p.done>=p.q)return tuntas();baris()},900)}
        else{coba++;p.miss++;stat().no++;sfx('byur');b.innerHTML=`<span class="krg">${karang}</span>`;b.disabled=true;gerak(nk.firstElementChild,[{transform:'none'},{transform:'translateY(-26px)'},{transform:'translateY(12px) rotate(-9deg)'},{transform:'rotate(7deg)'},{transform:'none'}],{duration:620});save();
          if(lepas){hati--;info()}
          if(coba===1&&!(lepas&&!hati)){bantuan(g.h1);nanti(()=>{jalur=1;sibuk=false},650)}
          else bantuan(g.h2,true,()=>{$('#hl').innerHTML='';if(lepas){if(!hati)return p.habis(mil,p.koinL||0);return baris()}n++;p.lkh++;beres(g.sk,false);if(p.done>=p.q)return tuntas();baris()})}},520)})};
  baris()}

// ---------- gali harta ----------
const TEMU=['🐚','🦴','🗝️','🧦','🪀','🥄','🔔','🧸'];
function gali(p){const qs=daftar(pendek,p.q,p.g);for(let i=0;i<qs.length;i++){let k=0;while(qs.some((x,j)=>j<i&&x.ans===qs[i].ans)&&k++<200)qs[i]=pendek(p.g[i%p.g.length])}
  const isi=new Set(qs.map(q=>q.ans)),umpan=shuffle(qs.flatMap(q=>q.w));for(const w of umpan)if(isi.size<12)isi.add(w);while(isi.size<12)isi.add(String(ri(12,99)));const petak=shuffle([...isi]);let n=0,coba=0,sibuk=false;
  papanDek('pasir',`<div class="lahan">${petak.map((v,i)=>`<button class="pt" data-v="${v}">${v}</button>`).join('')}</div>`);
  const tampil=()=>{const q=qs[n];coba=0;sibuk=false;$('#pn').innerHTML=`<div class="tny satu"><div class="tgh"><div class="sub">Gali di angka jawabannya</div><div class="q">${q.t}</div><div id="hl"></div>${CORET}</div></div>`;pasangCoret()};
  document.querySelectorAll('.pt').forEach(b=>b.onclick=()=>{if(sibuk||P!==p||b.classList.contains('buka'))return;const q=qs[n],ok=b.dataset.v===q.ans;sfx('gali');
    if(ok){sibuk=true;stat().ok++;catat('benar');p.lkh++;const last=n===qs.length-1;b.classList.add('buka');b.innerHTML=last?petiH(true):`<span class="tm">${TEMU[n%TEMU.length]}</span>`;gerak(b.firstElementChild,[{transform:'translateY(30px) scale(.3)'},{transform:'translateY(-12px) scale(1.15)'},{transform:'none'}],{duration:480});nanti(()=>sfx('ok'),180);kata(last?'Peti harta!':puji(),'.papan');beres(q.sk,coba===0);n++;nanti(()=>n<qs.length?tampil():tuntas(),last?1700:1000);return}
    coba++;p.miss++;stat().no++;nanti(()=>sfx('no'),160);save();const old=b.textContent;b.innerHTML='🦀';b.classList.add('kep');nanti(()=>{b.textContent=old;b.classList.remove('kep')},900);
    if(coba===1)bantuan(q.h1);else{sibuk=true;bantuan(`${q.h2}<br>Sekarang gali di <b>${q.ans}</b>.`,true,()=>{sibuk=false;$('#hl').innerHTML='';document.querySelector(`.pt[data-v="${q.ans}"]:not(.buka)`)?.classList.add('ayo')})}});
  tampil()}

// ---------- gudang koin: satuan, tukar, puluhan ----------
function tukar(p){let n=0,ak='';const main=()=>{let a,b,k=0;do[a,b]=angka(p.g[n%p.g.length]);while((a*b>99||a+'x'+b===ak)&&k++<80);ak=a+'x'+b;const t=Math.floor(a/10),o=a%10;let kn=o*b,kt=t*b,c=0,bersih=true;
    const gbr=f=>{const ktg=m=>kantong().repeat(m),kl=m=>`<div class="tpk">${KOIN.repeat(m)}</div>`;let L,R;
      L=f<2?[...Array(b)].map(()=>`<div class="brsn">${ktg(t)}</div>`).join('')+(c?`<div class="brsn baru">${ktg(c)}</div>`:''):`<div class="brsn lbr">${ktg(kt)}</div>`;
      if(f===0)R=[...Array(b)].map(()=>`<div class="brsn">${KOIN.repeat(o)}</div>`).join('');else{const pn=Math.floor(kn/10);R=[...Array(pn)].map(()=>`<button class="puluh">${KOIN.repeat(10)}<b>Tukar</b></button>`).join('')+(kn%10?`<div class="brsn">${KOIN.repeat(kn%10)}</div>`:'')}
      $('#pa').innerHTML=`<div class="gdg"><h2>${a} ${X} ${b} <small>${b} kelompok, masing-masing ${a}</small></h2><div class="lj"><div><b>Kantong (puluhan)</b>${L}</div><div><b>Koin (satuan)</b>${R||'<span class="soft">Habis ditukar</span>'}</div></div></div>`;
      document.querySelectorAll('.puluh').forEach(x=>x.onclick=()=>{if(f!==1)return;sfx('tukar');kn-=10;kt++;c++;gerak(x,[{transform:'none',opacity:1},{transform:'translateX(-60%) scale(.3)',opacity:0}],{duration:300});nanti(()=>{gbr(1);if(kn<10)nanti(puluhan,500)},300)})};
    const sl=()=>bersih=false,bn=s=>()=>{sfx('ok');kata(s||puji(),'.papan')};
    const puluhan=()=>{if(P!==p)return;tanya({q:c?`${t} ${X} ${b} + ${c} = ${SL}`:`${t} ${X} ${b} = ${SL}`,sub:c?`Ada tambahan ${c} kantong hasil tukar. Berapa kantong semuanya?`:'Berapa kantong semuanya?',ans:kt,h1:c?`Hitung ${t} ${X} ${b} dulu, lalu tambah ${c}.`:bk1(t,b),h2:`${t} ${X} ${b} = ${t*b}${c?`, ditambah ${c} menjadi <b>${kt}</b>`:''}.`},{benar:bn(),salah:sl,lanjut:()=>{p.lkh++;gbr(2);
      tanya({q:`${a} ${X} ${b} = ${SL}`,sub:`${kt} kantong dan ${kn} koin`,ans:a*b,h1:`${kt} kantong artinya ${kt*10}. Tambah ${kn} koin.`,h2:`${kt*10} + ${kn} = <b>${a*b}</b>`},{benar:bn(),salah:sl,lanjut:()=>{p.lkh++;beres(MP[p.g[n%p.g.length]],bersih);n++;n<p.q?main():tuntas()}})}})};
    gbr(0);tanya({q:`${o} ${X} ${b} = ${SL}`,sub:'Berapa koin satuan semuanya?',ans:o*b,h1:bk1(o,b),h2:bk2(o,b)},{benar:bn(),salah:sl,lanjut:()=>{p.lkh++;gbr(1);if(kn<10)return puluhan();
      Q=null;$('#pn').innerHTML=`<div class="tny satu"><div class="tgh"><div class="q kc">${kn} koin!</div><p class="ket">Setiap <b>10 koin</b> bisa ditukar jadi <b>1 kantong</b>. Ketuk barisan berisi 10 koin sampai tidak ada lagi yang bisa ditukar.</p></div></div>`}})};papanDek('kayu','');main()}

// ---------- bagi harta ----------
function bagi(p){let n=0,ak='';const main=()=>{const m=p.g[n%p.g.length];let a,b,k=0;do[a,b]=angka(m==='sisa'?'sisa':'bagi');while((a>(n<2?30:48)||b>(m==='kelompok'?9:8)||a+':'+b===ak)&&k++<200);ak=a+':'+b;const d=Math.floor(a/b),r=a%b,kel=m==='kelompok';let v=1,salah=0,sib=false;
    const aw=shuffle(AWAK.filter(x=>x.id<20)).slice(0,b),soalT=kel?`Ada <b>${a} koin</b>. Tiap kantong harus berisi <b>${b} koin</b>. Berapa kantong yang bisa diisi?`:`Bagikan <b>${a} koin</b> sama banyak kepada <b>${b} awak</b>.${m==='sisa'?' Kalau ada sisanya, berikan kepada Beo.':''}`;
    const gbr=(x,fin)=>{const G=kel?x:b,E=kel?b:x;let sisa=a;$('#pa').innerHTML=`<div class="bgi"><div class="klp" style="--g:${G>6?Math.ceil(G/2):Math.max(G,2)}">${[...Array(G)].map((_,i)=>{const y=Math.min(E,sisa);sisa-=y;return `<div class="kl ${y<E?'krg2':''}">${kel?`<span class="wd">${kantong('')}</span>`:`<span class="wd">${awak(aw[i])}</span>`}<div class="tk">${KOIN.repeat(y)}${'<i class="koin ks"></i>'.repeat(E-y)}</div></div>`}).join('')}</div><div class="tps ${fin&&r?'beo':''}">${fin&&r?`<span class="wd">${awak(AWAK[15])}</span>`:''}<div class="tpk">${KOIN.repeat(sisa)}</div><span>${sisa?(fin?`Sisa ${sisa} koin untuk Beo`:`${sisa} koin belum dibagi`):'Koinnya habis dibagi'}</span></div></div>`;
      document.querySelectorAll('.tk .koin').forEach((e,i)=>gerak(e,[{transform:'translateY(60px) scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:260,delay:Math.min(i*9,420),fill:'backwards'}));return sisa};
    gbr(0);$('.klp').innerHTML=kel?'':aw.map(x=>`<div class="kl"><span class="wd">${awak(x)}</span><div class="tk"></div></div>`).join('');
    const pan=ps=>{Q=null;$('#pn').innerHTML=`<div class="tny satu"><div class="tgh"><p class="ket">${soalT}</p><div class="dial"><button id="mn" aria-label="Kurangi">−</button><div><b id="dv">${v}</b><small>${kel?'kantong':'koin tiap awak'}</small></div><button id="pl" aria-label="Tambah">+</button></div><button class="btn lbr" id="bg">Bagikan!</button>${ps?`<div class="help"><button class="suara" aria-label="Bacakan">🔊</button><div>${ps}</div></div>`:''}</div></div>`;
      const g=x=>{v=Math.max(1,Math.min(12,v+x));$('#dv').textContent=v;gerak($('#dv'),[{transform:`translateY(${x*-10}px)`},{transform:'none'}],{duration:130})};on('#mn',()=>g(-1));on('#pl',()=>g(1));const su=$('#pn .suara');if(su)su.onclick=()=>baca(ps);
      on('#bg',()=>{if(sib)return;const perlu=v*b,u=kel?`${v} kantong berisi ${b}`:`${b} awak dapat ${v}`;sfx('koin');if(perlu>a){gbr(v);salah++;if(salah>2)p.miss++;return pan(`${u} koin perlu <b>${perlu} koin</b>, padahal hanya ada ${a}. Kurangi, ya!`)}
        if(a-perlu>=b){const s=gbr(v);salah++;if(salah>2)p.miss++;return pan(`Baru terpakai ${perlu} koin. Masih ada <b>${s} koin</b>, ${kel?'cukup untuk kantong lagi':'cukup untuk dibagi lagi'}. Tambah, ya!`)}
        sib=true;gbr(v,true);sfx('menang');kata('Pas sekali!','.papan');nanti(tny,1200)})};
    const tny=()=>{const L=[{q:`${a} ${T2} ${b} = ${SL}${r?' <small>sisa …</small>':''}`,sub:kel?'Berapa kantong yang terisi?':'Berapa koin untuk tiap awak?',ans:d,h1:`Lihat gambarnya. ${kel?'Hitung banyak kantong.':'Hitung koin milik satu awak.'}`,h2:`${d} ${X} ${b} = ${d*b}. Hasilnya <b>${d}</b>.`}];if(r)L.push({q:`${a} ${T2} ${b} = ${d} <small>sisa</small> ${SL}`,sub:'Berapa koin untuk Beo?',ans:r,h1:`${d} ${X} ${b} = ${d*b}. Berapa lagi sampai ${a}?`,h2:`${a} − ${d*b} = <b>${r}</b>`});
      let i=0,ber=salah<3;const t=()=>tanya(L[i],{benar:()=>{sfx('ok');kata(puji(),'.papan')},salah:()=>ber=false,lanjut:()=>{p.lkh++;if(++i<L.length)return t();beres(m==='sisa'?'sisa':'bagi',ber);n++;n<p.q?main():tuntas()}});t()};
    pan('')};papanDek('kayu','');main()}

// ---------- bagi harta besar: kantong lalu koin ----------
function bagi10(p){papanDek('kayu','');let n=0,ak='';const main=()=>{let a,b,k=0;const g=p.g[n%p.g.length];do[a,b]=angka(g);while(a+':'+b===ak&&k++<40);ak=a+':'+b;let kt=Math.floor(a/10),kn=a%10,pb=0,pc=0;const aw=shuffle(AWAK.filter(x=>x.id<25)).slice(0,b);
    const gbr=()=>{$('#pa').innerHTML=`<div class="bgi"><div class="klp" style="--g:${b>4?3:Math.max(2,b)}">${aw.map(x=>`<div class="kl"><span class="wd">${awak(x)}</span><div class="tk">${kantong().repeat(pb)}${KOIN.repeat(pc)}</div></div>`).join('')}</div><div class="tps"><div class="tpk">${kantong().repeat(kt)}${KOIN.repeat(kn)}</div><span>${kt+kn?`Belum dibagi: ${kt} kantong dan ${kn} koin`:'Semua sudah dibagi!'}</span></div></div>`};
    const pan=ps=>{Q=null;$('#pn').innerHTML=`<div class="tny satu"><div class="tgh"><div class="q">${a} ${T2} ${b}</div><p class="ket">Bagikan ${a} koin sama banyak kepada ${b} awak. Satu kantong berisi 10 koin.</p><div class="tmbl"><button class="btn" id="b1">${kantong()} Beri 1 kantong ke tiap awak</button><button class="btn y" id="b2">${KOIN} Beri 1 koin ke tiap awak</button><button class="btn w" id="b3">${kantong()} Buka 1 kantong jadi 10 koin</button></div>${ps?`<div class="help"><div>${ps}</div></div>`:''}</div></div>`;
      const beri=f=>{f();sfx('koin');gbr();if(!(kt+kn))return nanti(tny,700);pan('')};
      on('#b1',()=>kt>=b?beri(()=>{kt-=b;pb++}):pan(kt?`Hanya ada ${kt} kantong untuk ${b} awak. Tidak cukup. Buka kantongnya jadi koin!`:'Kantongnya sudah habis. Bagikan koinnya!'));
      on('#b2',()=>kn>=b?beri(()=>{kn-=b;pc++}):pan(kt?`Koinnya hanya ${kn}, belum cukup untuk ${b} awak. ${kt>=b?'Bagikan kantongnya dulu!':'Buka satu kantong!'}`:'Koinnya belum cukup.'));
      on('#b3',()=>{if(!kt)return pan('Kantongnya sudah habis.');if(kt>=b)return pan(`Masih ada ${kt} kantong, cukup untuk ${b} awak. Bagikan kantongnya dulu supaya cepat!`);kt--;kn+=10;sfx('tukar');gbr();pan('')})};
    const tny=()=>tanya({q:`${a} ${T2} ${b} = ${SL}`,sub:`Tiap awak dapat ${pb} kantong dan ${pc} koin`,ans:a/b,h1:`${pb} kantong artinya ${pb*10} koin. Tambah ${pc} koin.`,h2:`${pb*10} + ${pc} = <b>${a/b}</b>`},{benar:()=>{sfx('ok');kata(puji(),'.papan')},lanjut:pr=>{p.lkh++;beres('bagipul',pr);n++;n<p.q?main():tuntas()}});
    gbr();pan('')};main()}

// ---------- surat dalam botol ----------
function gBotol(p){let n=0,ak='';const main=()=>{let s,k=0;const g=p.g[n%p.g.length];do s=surat(g);while(s.t.slice(0,18)===ak&&k++<20);ak=s.t.slice(0,18);const st=langkahSurat(s);let i=0,ber=true;
    papanDek('pasir',`<div class="srt"><div class="ktp">${botol}</div><div class="krt"><button class="suara" id="bcs" aria-label="Bacakan surat">🔊</button><p>${s.t}</p></div>${CORET}</div>`);gerak($('.krt'),[{transform:'scale(.3) rotate(-12deg)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'ease-out'});$('#bcs').onclick=()=>baca(s.t);
    const t=()=>tanya(st[i],{jeda:900,benar:()=>{sfx('ok');kata(puji(),'.papan')},salah:()=>ber=false,lanjut:()=>{p.lkh++;if(++i<st.length)return t();bin('cerita',ber);beres(s.op===X?'kali':'bagi',ber);n++;n<p.q?main():tuntas()}});t()};main()}

// ---------- ladang empat petak ----------
function petak(p){papanDek('pasir','');let n=0;const qs=daftar(g=>{const [a,b]=angka(g);return {t:a+'x'+b,a,b}},p.q,p.g);const main=()=>{const {a,b}=qs[n],[x1,x0,y1,y0]=[a-a%10,a%10,b-b%10,b%10],W=560,H=380,wx=Math.min(430,Math.max(300,W*x1/a)),hy=Math.min(270,Math.max(200,H*y1/b)),C=[[x1,y1,0,0,wx,hy,'#e0a53c'],[x0,y1,wx,0,W-wx,hy,'#f0c463'],[x1,y0,0,hy,wx,H-hy,'#cf8b3a'],[x0,y0,wx,hy,W-wx,H-hy,'#e8b06a']];let i=0,ber=true;
    const gbr=()=>{const tx=(x,y,t,f=38,c='#2b1b12')=>`<text x="${x}" y="${y}" font-size="${f}" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="${c}" font-family="Andika">${t}</text>`;$('#pa').innerHTML=`<div class="ldg">${svg(660,470,`${tx(90+wx/2,30,x1)}${tx(90+wx+(W-wx)/2,30,x0)}${tx(44,66+hy/2,y1)}${tx(44,66+hy+(H-hy)/2,y0)}<g transform="translate(90 66)">${C.map(([u,v,x,y,w,h,c],k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k<i?c:k===i?'#fff3c0':'#f7e6b8'}" stroke="#7d4420" stroke-width="5" ${k===i?'stroke-dasharray="14 9"':''}/>${k<i?tx(x+w/2,y+h/2,u*v,40):tx(x+w/2,y+h/2,k===i?`${u} ${X} ${v}`:'?',k===i?32:30,k===i?'#b02a20':'#a87b3a')}`).join('')}</g>`)}</div>`};
    const nol=(u,v)=>(u>=10?1:0)+(v>=10?1:0),t=()=>{gbr();let s;if(i<4){const [u,v]=C[i],k=nol(u,v),u1=u>=10?u/10:u,v1=v>=10?v/10:v;s={q:`${u} ${X} ${v} = ${SL}`,sub:`${a} ${X} ${b}, petak ke-${i+1}`,ans:u*v,h1:k?`Tutup nolnya. Hitung ${u1} ${X} ${v1}, lalu tambahkan ${k===2?'dua':'satu'} nol.`:bk1(u,v),h2:k?`${u1} ${X} ${v1} = ${u1*v1}, tambahkan ${k===2?'dua':'satu'} nol: <b>${u*v}</b>`:bk2(u,v)}}
      else{const h=C.map(c=>c[0]*c[1]);s={q:`${a} ${X} ${b} = ${SL}`,sub:`Jumlahkan: ${h.join(' + ')}`,ans:a*b,h1:`Mulai dari yang besar: ${h[0]} + ${h[2]} = ${h[0]+h[2]}. Lalu tambah ${h[1]} dan ${h[3]}.`,h2:`${h[0]+h[2]} + ${h[1]} + ${h[3]} = <b>${a*b}</b>`}}
      tanya(s,{benar:()=>{sfx(i<4?'gali':'menang');kata(puji(),'.papan')},salah:()=>ber=false,lanjut:()=>{p.lkh++;i++;if(i<5)return t();beres('dua',ber);n++;n<p.q?main():tuntas()}})};t()};main()}
