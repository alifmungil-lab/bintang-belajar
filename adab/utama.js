const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-adab-v1';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const acakUrut=a=>{let r;do r=kocok(a);while(r.every((x,i)=>x===a[i]));return r};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
let S={poin:0,ks:{},nt:{},st:[],hist:{},har:null,cap:0,wj:0,bj:0,kem:{},baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},diPohon=false;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
function pindah(f){GEN++;diPohon=false;tutup();diam();layar=f;f()}
let tT;function toast(m,ms=2800){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function tabur(n=26){const w=['#f2789f','#ffb3c8','#ffd95c','#fff','#8fd39a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='klp';s.style.cssText=`left:${Math.random()*100}vw;background:${pick(w)};animation-delay:${Math.random()*.7}s;--g:${Math.random()*160-80}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),3900)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const aku_=(m='biasa')=>orang(`${WAJAH[S.wj]} b:${BAJU[S.bj]}`,m);
const FL=(k,s=26)=>`<svg viewBox="-42 -42 84 84" style="width:${s}px" aria-hidden="true">${k?mekar(0,0,1.05):kuncup(0,0,1.3)}</svg>`;
const bunga3=(n,s)=>`<span class="fl3" role="img" aria-label="${n} dari 3 bunga">${[0,1,2].map(i=>FL(i<n,s)).join('')}</span>`;

// ---------- kemajuan ----------
const bt=(i,j)=>S.ks[i+'-'+j]||0,banyak=i=>CERITA[i].filter((_,j)=>bt(i,j)).length,tamat=i=>banyak(i)===4;
const tot=()=>Object.keys(S.ks).length,totB=()=>Object.values(S.ks).reduce((a,b)=>a+b,0),gelar=(n=tot())=>[...GELAR].reverse().find(p=>n>=p[0])[1];
const stat=()=>S.hist[hari()]=Object.assign({cerita:0,main:0,nyata:0},S.hist[hari()]);
function nilai(k,ok){const a=S.kem[k]=S.kem[k]||[0,0];a[1]++;if(ok)a[0]++}
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){const n=bibit(d);S.har={d,ids:['cerita',['kata','susun','pilah'][n%3],['nyata','tepat','dalil'][(n>>>4)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id){const h=misi();if(!h.ids.includes(id))return;const m=MISI.find(x=>x.id===id),old=h.p[id]||0;h.p[id]=Math.min(m.n,old+1);if(old<m.n&&h.p[id]>=m.n)setTimeout(()=>toast('Misi selesai! '+m.t),400)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala dan musik ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Kelopak">${FL(1,24)} <span id="kn">${S.poin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function poin(n){S.poin+=n;const k=$('#kn');if(k)k.textContent=S.poin}
function setMusik(){if(!$('#modal').hidden)return;const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- pohon (layar utama) ----------
const tegak=()=>innerHeight>innerWidth||innerWidth<700;
const isiSvg=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
function lencana(i,x,y){const t=TEMPAT[i],[a,b,w]=t.c,n=banyak(i),L=LATAR[t.l](),R=62,s=2*R/w;
  return `<g class="lc ${n<4?'':'pnh'}" data-i="${i}" role="button" tabindex="0" aria-label="${t.n.replace('&','dan')}, ${n} dari 4 cerita"><circle cx="${x}" cy="${y+5}" r="${R+9}" fill="#1b5a3c" opacity=".35"/><circle cx="${x}" cy="${y}" r="${R+9}" fill="${n===4?'#ffc94d':'#fffdf7'}"/><clipPath id="lc${i}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#lc${i})"><g transform="translate(${x-R} ${y-R}) scale(${s}) translate(${-a} ${-b})">${(L.b).replace(/ class="pr"| data-m="[^"]*"/g,'')}</g></g>
   ${[0,1,2,3].map(j=>{const g=(-150+j*40)*Math.PI/180,X=x+Math.cos(g)*(R+8),Y=y+Math.sin(g)*(R+8);return bt(i,j)?mekar(X,Y,.56,['#f2789f','#ff9d7a','#f2789f','#d98be0'][j]):kuncup(X,Y,.8)}).join('')}
   <rect x="${x-90}" y="${y+R-6}" width="180" height="40" rx="20" fill="#fffdf7"/><text x="${x}" y="${y+R+21}" text-anchor="middle" class="lt">${t.n.replace('&','&amp;')}</text></g>`}
function pohonBesar(){const T=tegak(),W=T?700:1180,H=T?1060:650,cx=W/2,gy=T?1000:592,g=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const A=T?[[130,170,150],[350,110,150],[570,160,150],[110,400,150],[590,390,150],[120,640,150],[580,630,150],[200,800,130],[500,790,130],[350,420,220],[350,680,220]]:[[190,170,150],[370,110,140],[590,95,140],[810,110,140],[990,170,150],[130,320,130],[330,340,150],[590,300,190],[850,340,150],[1050,320,130]];
  const ak=T?920:470;
  return `<svg class="phn" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet"><path d="M-900 ${gy-14}Q${cx-300} ${gy-70} ${cx} ${gy-24}Q${cx+320} ${gy-76} ${W+900} ${gy-6}V${H+900}H-900Z" fill="#8fd08a"/><path d="M-900 ${gy+22}Q${cx} ${gy-22} ${W+900} ${gy+26}V${H+900}H-900Z" fill="#6fbd74"/>
   <path d="M${cx-46} ${gy+20}Q${cx-22} ${ak+30} ${cx-60} ${ak-110}L${cx-150} ${ak-190}L${cx-120} ${ak-205}L${cx-20} ${ak-130}L${cx} ${ak-240}L${cx+26} ${ak-130}L${cx+124} ${ak-205}L${cx+150} ${ak-188}L${cx+58} ${ak-104}Q${cx+24} ${ak+30} ${cx+54} ${gy+20}Q${cx} ${gy+4} ${cx-46} ${gy+20}Z" fill="#8a5b3a"/><path d="M${cx-10} ${gy-6}Q${cx} ${ak+30} ${cx-14} ${ak-40}" stroke="#6f4629" stroke-width="7" fill="none" stroke-linecap="round"/>
   ${A.map(([x,y,r])=>g(x,y+10,r,'#2c8455')).join('')}${A.map(([x,y,r])=>g(x,y-4,r-9,'#3b9c66')).join('')}${A.map(([x,y,r])=>g(x-r*.2,y-r*.24,r*.62,'#4bb078')).join('')}
   ${[...Array(34)].map((_,i)=>{const q=A[i%A.length],a=i*2.4,r=q[2]*(.3+(i%5)*.12);return `<path d="M0 -11Q11 0 0 11Q-11 0 0 -11Z" fill="${i%2?'#6cc791':'#2c8455'}" transform="translate(${q[0]+Math.cos(a)*r} ${q[1]+Math.sin(a)*r}) rotate(${i*47})"/>`}).join('')}
   ${HIAS.map((h,i)=>{if(!tamat(i))return'';const [x,y,s]=T?POHIAS[i][1]:POHIAS[i][0];return `<g class="hs" transform="translate(${x} ${y}) scale(${s})">${h()}</g>`}).join('')}
   <g transform="translate(${T?90:350} ${gy-(T?118:128)}) scale(${T?.62:.66})">${isiSvg(aku_(tot()>3?'tawa':'biasa'))}</g><path d="M${T?60:320} ${gy+30}Q${T?150:416} ${gy-28} ${T?250:512} ${gy+30}Z" fill="#6fbd74"/>
   ${TEMPAT.map((t,i)=>lencana(i,...(T?t.p:t.x))).join('')}</svg>`}
// tempat hiasan: [x,y,skala] lanskap dan potret
const POHIAS=[[[652,300,.44],[312,212,.4]],[[552,206,.42],[312,300,.4]],[[1066,-4,.42],[316,16,.4]],[[822,206,.4],[312,420,.4]],[[216,408,.4],[312,520,.42]],[[574,8,.36],[20,470,.36]],[[700,474,.62],[470,884,.64]],[[60,176,.4],[604,430,.4]]];
function pohon_(){diPohon=true;mood('pohon');kepala('Pohon Adab');const amb=siapAmbil();
  app.innerHTML=`<div class="kbn"><svg class="aw" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><circle cx="90" cy="70" r="46" fill="#ffe08a"/>${awan(60,170,.9)}${awan(1130,90,1)}</svg>${pohonBesar()}<div class="glr">${gelar()}<small>${tot()} dari 32 bunga mekar</small></div></div>
  <nav class="dock">${[['ms','🎯','Misi harian',amb],['nt','🏡','Tantangan',tantBaru()],['ka','💬','Kata Ajaib'],['su','🔢','Susun Langkah'],['pi','🌤️','Pilah Sikap'],['kl','🎁','Koleksi',S.poin>=20&&S.st.length<48?'!':0],['ak','🙂','Tentangku']].map(([id,ic,n,d])=>`<button id="${id}" class="${id==='ms'&&d?'hot':''}"><i>${ic}</i>${n}${d?`<span class="dot">${d}</span>`:''}</button>`).join('')}</nav>`;
  document.querySelectorAll('.lc').forEach(g=>g.onclick=()=>{sfx('tap');pindah(()=>daftar(+g.dataset.i))});
  const K={ms:halMisi,nt:tantangan,ka:kataAjaib,su:susun,pi:pilah,kl:()=>koleksi('stiker'),ak:tentang};for(const k in K)on('#'+k,()=>pindah(K[k]))}
function daftar(i){const T=TEMPAT[i];mood(T.mood);kepala(T.n.replace('&','&amp;'),()=>pindah(pohon_));const nx=CERITA[i].findIndex((_,j)=>!bt(i,j));
  app.innerHTML=`<div class="dft">${latar(T.l,'class="lt0"')}<div class="krts">${CERITA[i].map((c,j)=>`<button class="ck ${j===nx?'baru':''}" data-j="${j}"><span class="fg">${latar(c.l)}<span class="t2">${c.o.map((o,n)=>`<span style="width:${46*TOKOH[o][2]}%">${orang(TOKOH[o][0],bt(i,j)?'tawa':'biasa')}</span>`).join('')}</span></span><b>${c.t}</b>${bt(i,j)?bunga3(bt(i,j),30):`<small>${j===nx?'Mainkan cerita ini':'Belum dimainkan'}</small>`}</button>`).join('')}</div></div>`;
  on('.ck',b=>mulai(i,+b.dataset.j))}

// ---------- cerita: pilih sikap, lihat akibat, putar balik waktu ----------
let C0=null;
function mulai(i,j){C0={i,j,c:CERITA[i][j],n:0,salah:0,tepat:0};pindah(pembuka)}
const keluar=()=>{const i=C0.i;modal('<h2>Berhenti dulu?</h2><p>Cerita ini akan dimulai dari awal nanti.</p><div class="row mid"><button class="btn w" id="ya">Berhenti</button><button class="btn" id="tdk">Lanjut bermain</button></div>');on('#tdk',tutup);on('#ya',()=>pindah(()=>daftar(i)))};
function panggung(isi){const {c,i}=C0;mood(TEMPAT[i].mood);kepala(c.t,keluar);
  app.innerHTML=`<div class="crt"><div class="pgg" id="pgg">${latar(c.l,'class="lt0"')}<div class="org0"><div class="ork hero" id="o-aku" style="--s:.86">${aku_()}<span>Kamu</span></div>${c.x?`<div class="bnd">${benda(c.x)}</div>`:''}<div class="gr2">${c.o.map(o=>`<div class="ork" id="o-${o}" style="--s:${TOKOH[o][2]}">${orang(TOKOH[o][0])}<span>${TOKOH[o][1]}</span></div>`).join('')}</div></div><div class="blh" id="blh" hidden></div></div><div class="pnl" id="pnl">${isi}</div></div>`}
const rupa=(id,m)=>{const e=$('#o-'+id);if(!e)return;e.firstElementChild.outerHTML=id==='aku'?aku_(m):orang(TOKOH[id][0],m)};
function ucap(id,t){const b=$('#blh');document.querySelectorAll('.ork').forEach(e=>e.classList.remove('bic'));if(!id){b.hidden=true;return}
  const e=$('#o-'+id),p=$('#pgg').getBoundingClientRect(),r=e.getBoundingClientRect();e.classList.add('bic');b.innerHTML=`<b>${TOKOH[id][1]}</b>${t}`;b.hidden=false;const w=b.offsetWidth,x=r.left+r.width/2-p.left,L=Math.max(10,Math.min(p.width-w-10,x-w/2));b.style.left=L+'px';b.style.bottom=Math.min(p.height-b.offsetHeight-8,p.bottom-r.top-6)+'px';b.style.setProperty('--tx',Math.max(24,Math.min(w-24,x-L))+'px')}
const semua=m=>{rupa('aku',m);C0.c.o.forEach(o=>rupa(o,m))};
const titik=()=>`<div class="ttk" aria-label="Bagian ${C0.n+1} dari 3">${[0,1,2].map(k=>`<i class="${k<C0.n?'on':k===C0.n?'kini':''}"></i>`).join('')}</div>`;
function pembuka(){const {c}=C0;panggung(`<p class="nr">${c.a}</p><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn" id="go">Mulai cerita ▶</button></div>`);on('#bc',()=>baca(c.a));on('#go',()=>{diam();babak()})}
function babak(){const {c,n,i}=C0,b=c.b[n];let coba=0;panggung('');ucap();
  const bacaan=()=>`${b.s} ${b.q}`,selesaiB=()=>{nilai(i,!coba);if(!coba){C0.tepat++;catat('tepat');save()}};
  const kepB=()=>`<div class="kp">${titik()}<button class="btn w s" id="bc">🔊 Bacakan</button></div><p class="nr">${b.s}</p><h3>${b.q}</h3>`;
  const lanjut=()=>{diam();C0.n++;C0.n<3?babak():mutiara()};
  const benar=(t,id,u)=>{selesaiB();$('#pgg').classList.remove('sdh');semua('tawa');ucap(id,u);sfx('ok');tabur(14);
    $('#pnl').innerHTML=`${titik()}<div class="hsl ya"><b>${pick(['Pilihan yang indah!','Masyaallah, bagus!','Tepat sekali!','Kamu hebat!'])}</b><p>${t}</p></div>${!id&&u?`<p class="nr">${u}</p>`:''}<p class="wh">${b.w}</p><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn" id="lj">Lanjut ▶</button></div>`;
    on('#bc',()=>baca(`${id?TOKOH[id][1]+' berkata, '+u:u||''} ${b.w}`));on('#lj',lanjut)};
  const tampilP=mati=>{semua('biasa');ucap();$('#pgg').classList.remove('sdh');$('#pnl').innerHTML=`${kepB()}<div class="ops">${urut.map(x=>`<button class="op ${mati.includes(x)?'tdk':''}" data-x="${x}" ${mati.includes(x)?'disabled':''}>${b.p[x][0]}</button>`).join('')}</div>`;on('#bc',()=>baca(bacaan()+' '+urut.filter(x=>!mati.includes(x)).map((x,k)=>`Pilihan ${k+1}. ${b.p[x][0]}`).join('. ')));
    on('.op',B=>{const x=+B.dataset.x,[t,id,u]=b.p[x];diam();if(!x)return benar(t,id,u);coba++;C0.salah++;sfx('no');semua('sedih');$('#pgg').classList.add('sdh');ucap(id,u);
      $('#pnl').innerHTML=`${titik()}<div class="hsl no"><b>Lihat akibatnya</b><p>${t}</p></div>${!id?`<p class="nr">${u}</p>`:''}<p class="wh">Untung ini cerita. Kamu bisa memutar balik waktu dan memilih lagi.</p><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn y" id="pb">⏪ Putar balik waktu</button></div>`;
      on('#bc',()=>baca(`${id?TOKOH[id][1]+' berkata, '+u:u}`));$('#pb').onclick=()=>{diam();sfx('putar');$('#pgg').classList.add('ptr');$('#pb').disabled=true;nanti(()=>{$('#pgg').classList.remove('ptr');tampilP([...mati,x])},650)}})};
  let urut;
  if(b.j==='P'){urut=kocok([0,1,2]);tampilP([])}
  if(b.j==='U'){$('#pnl').innerHTML=kepB()+papanUrut(b.u);on('#bc',()=>baca(bacaan()));mainUrut(b.u,()=>{coba++;C0.salah++},()=>nanti(()=>benar(b.u.join(', lalu ').toLowerCase().replace(/^./,x=>x.toUpperCase()).replace('ibu','Ibu')+'.','',''),600))}
  if(b.j==='C'){const it=kocok(b.c),pil=new Set;$('#pnl').innerHTML=kepB()+`<div class="cks">${it.map(([t],x)=>`<button class="op ck1" data-x="${x}" aria-pressed="false"><i></i>${t}</button>`).join('')}</div><p class="km" id="km" role="status">Boleh memilih lebih dari satu.</p><div class="row"><button class="btn" id="pr">Periksa</button></div>`;on('#bc',()=>baca(bacaan()+' '+it.map(x=>x[0]).join('. ')));
    on('.ck1',B=>{const x=+B.dataset.x;if(B.classList.contains('tdk'))return;pil.has(x)?pil.delete(x):pil.add(x);B.classList.toggle('pil',pil.has(x));B.setAttribute('aria-pressed',pil.has(x))});
    on('#pr',()=>{if(!pil.size)return toast('Pilih dulu, ya.');const kel=[...pil].filter(x=>!it[x][1]),kur=it.filter((q,x)=>q[1]&&!pil.has(x)).length;if(!kel.length&&!kur)return benar(it.filter(q=>q[1]).map(q=>q[0]).join('. ')+'.','','');
      coba++;C0.salah++;sfx('no');kel.forEach(x=>{pil.delete(x);const B=$(`.ck1[data-x="${x}"]`);B.classList.remove('pil');B.classList.add('tdk');B.setAttribute('aria-pressed',false)});
      $('#km').className='km no';$('#km').textContent=(kel.length?'Yang dicoret itu belum baik. ':'')+(kur?`Masih ada ${kur} lagi yang baik.`:'Sekarang tekan Periksa lagi.')})}}
const papanUrut=u=>{const a=acakUrut(u.map((_,x)=>x));return `<div class="ops u">${a.map(x=>`<button class="op ur" data-x="${x}"><i>?</i>${u[x]}</button>`).join('')}</div><p class="km" id="km" role="status">Ketuk dari langkah yang pertama.</p>`};
function mainUrut(u,salah,usai){let k=0;document.querySelectorAll('.ur').forEach(B=>B.onclick=()=>{if(B.classList.contains('ya'))return;const x=+B.dataset.x;if(x===k){sfx('temu');B.classList.add('ya');B.firstElementChild.textContent=++k;$('#km').className='km';$('#km').textContent=k<u.length?'Bagus! Lalu apa?':'Urutannya benar!';if(k===u.length)usai()}else{sfx('no');salah();B.classList.remove('gyg');void B.offsetWidth;B.classList.add('gyg');$('#km').className='km no';$('#km').textContent=k?`Belum. Apa yang dilakukan setelah “${u[k-1]}”?`:'Belum. Cari yang paling awal dilakukan.'}})}
const dalam=s=>s.replace(/“/g,'‘').replace(/”/g,'’').replace(/"([^"]*)"/g,'‘$1’');
const kartuM=k=>{const m=MUT[k];return `<div class="mtr"><p class="ar" lang="ar" dir="rtl">${m.a}</p><p class="ari">“${dalam(m.i)}”</p><p class="sm">${m.s}</p></div>`};
function mutiara(){const {c,i,j,salah}=C0,b=salah?salah<=2?2:1:3,lama=bt(i,j),g0=gelar(),t0=tamat(i);S.ks[i+'-'+j]=Math.max(lama,b);const dpt=(lama?4:10)+Math.max(0,b-lama)*3,tx=[];
  if(!t0&&tamat(i))tx.push(`Semua cerita ${TEMPAT[i].n} selesai! Ada hiasan baru di pohonmu.`);if(gelar()!==g0)tx.push(`Sekarang kamu adalah ${gelar()}!`);stat().cerita++;catat('cerita');poin(dpt);save();mood('menang');sfx('menang');tabur(34);kepala(c.t,()=>pindah(()=>daftar(i)));
  app.innerHTML=`<div class="page mt"><div class="mt2"><div class="mtk"><div class="fbs">${lama?'':'<span>Satu bunga mekar di pohonmu!</span>'}${bunga3(b,64)}</div><p class="dpt">+${dpt} kelopak</p>${tx.map(t=>`<p class="nr"><b>${t}</b></p>`).join('')}<div class="tgr"><h3>🏡 Tantangan di rumah</h3><p>${c.r}</p></div></div><div><h2>Mutiara dari cerita ini</h2>${kartuM(c.m)}<button class="btn w s" id="bc">🔊 Bacakan artinya</button></div></div>
   <div class="row mid" style="margin-top:22px"><button class="btn w" id="ul">↺ Main lagi</button>${j<3?'<button class="btn" id="nx">Cerita berikutnya ▶</button>':''}<button class="btn ${j<3?'w':''}" id="ph">Lihat pohonku</button></div></div>`;
  on('#bc',()=>baca(MUT[c.m].i));on('#ul',()=>mulai(i,j));on('#nx',()=>mulai(i,j+1));on('#ph',()=>pindah(pohon_))}

// ---------- tantangan nyata ----------
const semuaC=()=>CERITA.flatMap((a,i)=>a.map((c,j)=>({c,i,j,k:i+'-'+j}))),tantBaru=()=>semuaC().filter(x=>S.ks[x.k]&&!S.nt[x.k]).length;
function tantangan(){mood('pohon');kepala('Tantangan di Rumah',()=>pindah(pohon_));const A=semuaC().filter(x=>S.ks[x.k]),blm=A.filter(x=>!S.nt[x.k]),sdh=A.filter(x=>S.nt[x.k]);
  const kr=x=>`<div class="${S.nt[x.k]?'ok':''}"><div class="tx">${x.c.r}<br><span class="soft">Dari cerita “${x.c.t}”</span></div>${S.nt[x.k]?`<b class="crp">Sudah!<small>${new Date(S.nt[x.k]+'T12:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</small></b>`:`<button class="btn s" data-k="${x.k}">Sudah kulakukan</button>`}</div>`;
  app.innerHTML=`<div class="page"><h2>Adab yang sungguhan!</h2><p class="soft">Lakukan tantangan ini di rumah, lalu minta Ayah atau Ibu memberi cap.</p>${blm.length?`<div class="misi">${blm.map(kr).join('')}</div>`:`<div class="ksg">${FL(0,70)}<p>${A.length?'Semua tantanganmu sudah selesai. Mainkan cerita baru untuk mendapat tantangan lagi.':'Belum ada tantangan. Selesaikan satu cerita dulu, ya.'}</p></div>`}${sdh.length?`<h3>Sudah dicap (${sdh.length})</h3><div class="misi">${sdh.map(kr).join('')}</div>`:''}</div>`;
  on('[data-k]',b=>{const x=A.find(y=>y.k===b.dataset.k);modal(`<h2>Panggil Ayah atau Ibu</h2><p>${x.c.r}</p><p class="soft">Ayah atau Ibu menekan cap ini selama 2 detik kalau sudah melihat anak melakukannya.</p><button class="cap0" id="cp"><span></span><b>CAP</b></button><button class="btn w s" id="tt">Nanti saja</button>`);on('#tt',tutup);let t;const c=$('#cp'),st=()=>{clearTimeout(t);c.classList.remove('tkn')};
    c.onpointerdown=()=>{c.classList.add('tkn');sfx('tap');t=setTimeout(()=>{S.nt[x.k]=hari();stat().nyata++;catat('nyata');poin(15);save();sfx('cap');sfx('menang');tabur();tutup();tantangan();toast('Barakallah! Kamu mendapat 15 kelopak.')},2000)};c.onpointerup=c.onpointerleave=c.onpointercancel=st})}

// ---------- permainan kecil ----------
const baris=(n,h)=>`<div class="ttk">${[...Array(n)].map((_,i)=>`<i class="${i<h.length?(h[i]?'on':'sk'):i===h.length?'kini':''}"></i>`).join('')}</div>`;
function tamatMain(id,h,lagi){const b=h.filter(Boolean).length,n=h.length,d=4+Math.round(8*b/n);stat().main++;catat(id);poin(d);save();sfx('menang');if(b>=n*.7)tabur();modal(`<div class="tk2">${aku_('tawa')}</div><h2>${b===n?'Sempurna!':'Kerja bagus!'}</h2><p>${b} dari ${n} benar pada percobaan pertama.</p><p class="dpt">+${d} kelopak</p><div class="row mid"><button class="btn w" id="ph">Ke pohon</button><button class="btn" id="lg">Main lagi</button></div>`);on('#ph',()=>pindah(pohon_));on('#lg',()=>pindah(lagi))}
function kataAjaib(){mood('main');kepala('Kata Ajaib',()=>pindah(pohon_));const q=kocok(KATA).slice(0,6),h=[];
  const soal=()=>{const [s,...o]=q[h.length];let c=0,us=false;app.innerHTML=`<div class="page"><div class="mn">${baris(6,h)}<div class="kdn"><p>${s}</p></div><h3 class="tg">Apa yang kamu ucapkan?</h3><div class="ops">${kocok([0,1,2]).map(x=>`<button class="op" data-x="${x}">${o[x]}</button>`).join('')}</div><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button></div></div></div>`;on('#bc',()=>baca(s));
    on('.op',B=>{if(us||B.classList.contains('tdk'))return;if(B.dataset.x==='0'){us=true;B.classList.add('ya');sfx('ok');h.push(!c);nanti(()=>h.length<6?soal():tamatMain('kata',h,kataAjaib),1100)}else{c++;sfx('no');B.classList.add('tdk');toast('Coba cari ucapan yang lebih cocok.')}})};soal()}
function susun(){mood('main');kepala('Susun Langkah',()=>pindah(pohon_));const q=kocok(LANGKAH).slice(0,3),h=[];
  const soal=()=>{const [t,...u]=q[h.length];let c=0;app.innerHTML=`<div class="page"><div class="mn">${baris(3,h)}<h2 class="tg">${t}</h2>${papanUrut(u)}</div></div>`;mainUrut(u,()=>c++,()=>{h.push(!c);nanti(()=>h.length<3?soal():tamatMain('susun',h,susun),1200)})};soal()}
function pilah(){mood('main');kepala('Pilah Sikap',()=>pindah(pohon_));const q=kocok(SIKAP).slice(0,8),h=[];
  const soal=()=>{const [t,a,w]=q[h.length];let us=false;app.innerHTML=`<div class="page"><div class="mn">${baris(8,h)}<div class="kdn"><p>${t}</p></div><div class="plb"><button class="btn w" data-x="0"><i>🌧️</i>Belum baik</button><button class="btn" data-x="1"><i>☀️</i>Sudah baik</button></div><p class="km" id="km" role="status">Menurutmu, bagaimana sikap ini?</p><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn y" id="lj" hidden>Lanjut ▶</button></div></div></div>`;on('#bc',()=>baca(us?w:t));
    on('.plb .btn',B=>{if(us)return;us=true;const ok=+B.dataset.x===a;h.push(ok);sfx(ok?'ok':'no');document.querySelectorAll('.plb .btn').forEach(o=>{if(+o.dataset.x!==a)o.disabled=true});$('#km').className='km '+(ok?'ya':'no');$('#km').innerHTML=`<b>${ok?'Tepat!':a?'Ini sudah baik.':'Ini belum baik.'}</b> ${w}`;$('#lj').hidden=false});
    on('#lj',()=>h.length<8?soal():tamatMain('pilah',h,pilah))};soal()}

// ---------- misi, keranjang, koleksi ----------
function halMisi(){mood('pohon');const h=misi(),sm=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',()=>pindah(pohon_));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu keranjang stiker gratis.</p><div class="misi">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 10 kelopak</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:20px 0"><button class="btn y" id="pk" ${sm&&!h.peti?'':'disabled'}>${h.peti?'Keranjang hari ini sudah dibuka':'🎁 Buka keranjang misi'}</button></div>
  <h3>Cap kebaikan</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu piala. Capmu tidak hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?FL(1,34):''}</span>`).join('')}<span class="${isi===5?'on':''}">${PIALA[Math.min(5,isi===5?S.cap/5-1:Math.floor(S.cap/5))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;poin(10);sfx('koin');save();halMisi()});
  on('#pk',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();keranjang(true,()=>{halMisi();if(md){tabur();modal(`<div class="pl0">${PIALA[S.cap/5-1]}</div><h2>Piala baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn" id="x">Alhamdulillah!</button></div>`);on('#x',tutup)}})})}
const KRJ=b=>svg('0 0 200 180',`<path d="M40 92Q40 ${b?-6:10} 100 ${b?-6:10}Q160 ${b?-6:10} 160 92" fill="none" stroke="#a5713a" stroke-width="13"/>${b?`<g>${mekar(62,72,.8)}${mekar(100,56,1,'#ffb02e')}${mekar(140,72,.8,'#b873dd')}</g>`:'<path d="M20 88Q100 50 180 88Z" fill="#f2789f"/><path d="M40 82Q100 58 160 82" stroke="#ffd0de" stroke-width="7" stroke-dasharray="4 13" stroke-linecap="round" fill="none"/>'}<path d="M20 86H180L158 170H42Z" fill="#d99a52"/><path d="M28 112H172M36 140H164M66 88L74 168M100 88V168M134 88L126 168" stroke="#b0762f" stroke-width="7"/><path d="M14 80H186V96H14Z" fill="#b0762f"/>`);
function keranjang(gratis,usai){const sisa=STIK.filter(s=>!S.st.includes(s.id));if(!sisa.length){if(gratis){poin(20);save();toast('Semua stiker sudah lengkap! Kamu mendapat 20 kelopak.')}return usai()}
  if(!gratis){if(S.poin<20)return toast(`Kumpulkan ${20-S.poin} kelopak lagi untuk membuka keranjang.`);poin(-20)}
  const s=pick(sisa);S.st.push(s.id);const penuh=SSET[s.set].it.every((_,j)=>S.st.includes(s.set*8+j));if(penuh)poin(30);save();
  modal(`<h2>Ketuk keranjangnya!</h2><button id="bp" class="pic" aria-label="Buka keranjang">${KRJ(false)}</button>`);
  $('#bp').onclick=()=>{sfx('kotak');$('#bp').disabled=true;$('#bp').innerHTML=KRJ(true);setTimeout(()=>{tabur();modal(`<div class="pic">${s.g()}</div><h2>${s.n}</h2><p class="soft">Stiker baru untuk halaman ${SSET[s.set].n}</p>${penuh?'<p><b>Satu halaman lengkap! +30 kelopak</b></p>':''}<div class="row mid"><button class="btn" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();usai()})},600)}}
function koleksi(tab){mood('pohon');kepala('Koleksi',()=>pindah(pohon_));const A=semuaC(),pn=A.filter(x=>S.ks[x.k]);
  const isi={stiker:()=>`<div class="row"><button class="btn y" id="bl" ${S.poin<20||S.st.length>=48?'disabled':''}>🎁 Buka keranjang (20 kelopak)</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${SSET.map((s,i)=>`<h3>${s.n} (${s.it.filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb">${s.it.map((n,j)=>{const q=STIK[i*8+j];return S.st.includes(q.id)?`<div style="background:${s.c}">${q.g()}${n}</div>`:`<div class="no"><div class="sil">${q.g()}</div>Belum ada</div>`}).join('')}</div>`).join('')}`,
   mutiara:()=>`<p class="soft">Ayat dan hadis dari cerita yang sudah kamu selesaikan. Ketuk untuk membacanya.</p><div class="mts">${A.map(x=>S.ks[x.k]?`<button data-m="${x.c.m}" data-t="${x.c.t}"><b>${x.c.t}</b><span class="ar" lang="ar" dir="rtl">${MUT[x.c.m].a.split(' ').slice(0,6).join(' ')}${MUT[x.c.m].a.split(' ').length>6?' …':''}</span><small>${MUT[x.c.m].s}</small></button>`:`<div class="no"><b>${x.c.t}</b><small>Selesaikan ceritanya dulu</small></div>`).join('')}</div>`,
   piala:()=>`<p class="soft">Satu piala untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb p6">${PIALA.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['mutiara',`Mutiara ${pn.length}/32`],['piala',`Piala ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-tb="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('[data-tb]',b=>koleksi(b.dataset.tb));on('#bl',()=>keranjang(false,()=>koleksi('stiker')));
  on('[data-m]',b=>{const k=b.dataset.m;catat('dalil');save();modal(`<h2>${b.dataset.t}</h2>${kartuM(k)}<div class="row mid"><button class="btn w" id="bc">🔊 Bacakan artinya</button><button class="btn" id="tt">Tutup</button></div>`,'lbr');on('#bc',()=>baca(MUT[k].i));on('#tt',()=>{diam();tutup()})})}

// ---------- tentangku dan orang tua ----------
const pilihW=()=>`<div class="pilih">${WAJAH.map((w,i)=>`<button data-w="${i}" class="${i===S.wj?'on':''}" aria-label="Wajah ${i+1}">${orang(`${w} b:${BAJU[S.bj]}`)}</button>`).join('')}</div>`;
function tentang(){mood('pohon');kepala('Tentangku',()=>pindah(pohon_));const nx=GELAR.find(p=>p[0]>tot());
  app.innerHTML=`<div class="page"><div class="rias"><div><div class="cermin">${aku_('tawa')}</div><h2>${gelar()}</h2><p class="soft">${tot()} dari 32 cerita selesai.${nx?` Selesaikan ${nx[0]-tot()} cerita lagi untuk menjadi ${nx[1]}.`:''}</p></div><div><h3>Wajah</h3>${pilihW()}<h3>Warna baju</h3><div class="warna">${BAJU.map((c,i)=>`<button data-b="${i}" class="${i===S.bj?'on':''}" style="background:${WR[c]}" aria-label="${c}"></button>`).join('')}</div>
  <h3>Hiasan pohon</h3><p class="soft">Selesaikan 4 cerita di satu tempat untuk mendapat hiasannya.</p><div class="alb">${HIAS.map((g,i)=>tamat(i)?`<div>${S2(g())}${TEMPAT[i].n}</div>`:`<div class="no"><div class="sil">${S2(g())}</div>${TEMPAT[i].n}</div>`).join('')}</div></div></div><div class="row mid" style="margin-top:22px"><button class="btn w" id="ot">Halaman orang tua</button></div></div>`;
  const lagi=()=>{save();const y=$('.page').scrollTop;tentang();$('.page').scrollTop=y};on('[data-w]',b=>{S.wj=+b.dataset.w;lagi()});on('[data-b]',b=>{S.bj=+b.dataset.b;lagi()});on('#ot',()=>pindah(ortu))}
function awal(){modal(`<h2>Selamat datang di Pohon Adab!</h2><p>Setiap kali kamu memilih sikap yang baik dalam cerita, satu bunga akan mekar di pohonmu. Pilih dulu wajahmu:</p>${pilihW()}<div class="row mid"><button class="btn" id="go">Mulai cerita pertama ▶</button></div>`);on('[data-w]',b=>{S.wj=+b.dataset.w;save();awal()});on('#go',()=>{S.baru=false;save();mulai(0,0)})}
function ortu(){kepala('Halaman Orang Tua',()=>pindah(tentang));const h=stat();
  app.innerHTML=`<div class="page"><h2>Perkembangan</h2><div class="stat"><div><b>${h.cerita}</b>cerita selesai hari ini</div><div><b>${tot()}/32</b>cerita selesai</div><div><b>${totB()}/96</b>bunga terkumpul</div><div><b>${Object.keys(S.nt).length}</b>tantangan rumah dicap</div></div>
  <h3>Sikap terbaik pada pilihan pertama</h3><p class="soft">Angka yang rendah bisa menjadi bahan obrolan, bukan alasan untuk menegur.</p><div class="misi">${TEMPAT.map((t,i)=>{const [a,b]=S.kem[i]||[0,0];return `<div><div class="tx">${t.n}<div class="bar"><i style="width:${b?100*a/b:0}%"></i></div></div><b>${b?`${a} dari ${b}`:'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Cara mendampingi</h3><p>Tanyakan “Menurutmu, bagaimana perasaan Nenek?” saat anak melihat akibat pilihannya. Setelah cerita selesai, pilih satu tantangan dan lakukan bersama. Cap tantangan ditekan 2 detik oleh Ayah atau Ibu.</p>
  <h3>Sumber ayat dan hadis</h3><p>Terjemahan ayat memakai terjemahan Kementerian Agama RI. Hadis diambil dari Shahih Bukhari, Shahih Muslim, dan Sunan Tirmidzi (hadis no. 1920 dinilai sahih oleh Al-Albani). Sebagian besar berupa potongan, dan artinya disusun dengan bahasa sederhana. Nomor hadis Muslim mengikuti Abdul Baqi, sehingga bisa berbeda dengan aplikasi hadis lain.</p><p>Cerita dan tokohnya karangan. Kalau di rumah ada kebiasaan yang berbeda, ikuti bimbingan orang tua dan guru mengaji.</p>
  <h3>Hari bermain terakhir</h3><div class="misi">${Object.entries(S.hist).filter(([,x])=>x.cerita+x.main+x.nyata).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.cerita} cerita, ${x.main} permainan, ${x.nyata} tantangan</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Semua cerita sudah terbuka sejak awal. Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#rs',()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Bunga, kelopak, stiker, dan cap di aplikasi ini akan hilang selamanya.</p><div class="row mid"><button class="btn w" id="ya">Hapus semua</button><button class="btn" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if(diPohon&&$('#modal').hidden)pohon_()}const b=$('#blh'),e=$('.ork.bic');if(b&&!b.hidden&&e)ucap(e.id.slice(2),b.innerHTML.replace(/^<b>.*?<\/b>/,''))},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('lc'))e.target.onclick()});
layar=pohon_;pohon_();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
