// Panggung Irama: pukulan turun di jalurnya, anak memukul pad tepat saat sampai.
function pilihPanggung(i=S.tempat||0){if(!buka(i))i=0;S.tempat=i;mood(TEMPAT[i].l[0]);kepala('Panggung Irama',pulang);const T=TEMPAT[i];
  app.innerHTML=`<div class="tempat">${latar(i)}<div class="pentas">${band(4).map((o,j)=>tokoh({...o,f:j%2})).join('')}</div>
  <div class="kartu"><h2>${T.n}</h2><p class="soft">${T.j}</p><div class="lagus">${T.l.map(k=>`<div class="lg"><h3>${LAGU[k].n}</h3><div class="tk3">${TINGKAT.map((t,j)=>`<button data-k="${k}" data-t="${j}" class="t${j}"><b>${t.n}</b><small>${t.lj} pad</small>${bint(irB(k,j))}</button>`).join('')}</div></div>`).join('')}</div><button class="btn w s" id="fk">💡 Tentang musik ini</button></div>
  <div class="tmp">${TEMPAT.map((t,j)=>`<button data-i="${j}" class="${j===i?'on':''} ${buka(j)?'':'no'}">${buka(j)?'':'🔒 '}${t.n}</button>`).join('')}</div></div>`;
  on('.tmp button',b=>{const j=+b.dataset.i;if(!buka(j))return toast(`Mainkan satu lagu di ${TEMPAT[j-1].n} dulu, ya!`);save();pilihPanggung(j)});
  on('.tk3 button',b=>pindah(()=>mainIrama(b.dataset.k,+b.dataset.t)));
  on('#fk',()=>{modal(`<h2>${T.j}</h2><p>${T.f}</p><div class="row mid"><button class="btn w" id="bc">🔊 Bacakan</button><button class="btn g" id="x">Oke</button></div>`);on('#bc',()=>baca(T.f));on('#x',tutup)})}
const BENTUK=[(g,r)=>{g.arc(0,0,r*.42,0,7)},(g,r)=>{const a=r*.36;g.rect(-a,-a,a*2,a*2)},(g,r)=>{for(let i=0;i<10;i++){const q=i%2?r*.24:r*.54,a=i*Math.PI/5-Math.PI/2;g[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}g.closePath()},(g,r)=>{const a=r*.5;g.moveTo(0,-a);g.lineTo(a,0);g.lineTo(0,a);g.lineTo(-a,0);g.closePath()}];
let IR=null; // permainan yang sedang berjalan (juga dibaca oleh uji otomatis)
function mainIrama(k,tk){mood(null);const L=LAGU[k],T=TINGKAT[tk],ti=DARI[k];
  if(!S.tahuIrama)return ajarIrama(()=>{S.tahuIrama=true;save();mainIrama(k,tk)},()=>pindah(()=>pilihPanggung(ti)));
  const N=petaPukul(k,tk).map(n=>({...n})),bd=band(4);
  kepala(L.n,()=>berhentiDulu(),{main:()=>berhentiDulu()});$('#mus').innerHTML=JD;$('#mus').setAttribute('aria-label','Jeda');
  app.innerHTML=`<div class="arena">${latar(ti)}<div class="sisi ki">${tokoh({...bd[0]})}${tokoh({...bd[1],f:1})}</div><div class="sisi ka">${tokoh({...bd[2],f:1})}${aku({g:'jalan,atas'})}</div><canvas id="cv"></canvas><div class="skor"><div><b id="sk">0</b><small>nilai</small></div><div class="pjg"><i id="pj"></i></div><div><b id="km">0</b><small>beruntun</small></div></div></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');let W,H,X0,LW,Y1,R,dpr;
  const ukur=()=>{const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;const tw=W>H&&W>700?Math.min(W*.54,[330,460,590][tk]):Math.min(W-16,[420,520,640][tk]);LW=tw/T.lj;X0=(W-tw)/2;R=Math.min(LW*.42,64);Y1=H-R-20};
  ukur();addEventListener('resize',ukur);
  const sd=30/L.bpm,q=60/L.bpm,t0=ac().currentTime+q*4+.5,c0=t0-q*4;for(let i=0;i<4;i++)PUKUL.stik(actx,MASTER,c0+i*q,.5);
  const p=PEMAIN=putar(L,{lap:2,t0,vol:.78,drum:.38,ekor:.6,usai:()=>selesaiIrama(k,tk,hsl)});
  const hsl={pas:0,bagus:0,lewat:0,kombo:0,maks:0,skor:0,n:N.length},pop=[],kilau=[0,0,0,0];N.forEach(n=>n.w=t0+n.t*sd);let aw=0;IR={N,hsl,T,p,pukul:j=>tekan(j),jam:()=>waktu()-telat()};
  function tekan(j,now=IR.jam()){kilau[j-1]=performance.now();let best=null,bd=T.tol;for(let i=aw;i<N.length;i++){const n=N[i],d=Math.abs(n.w-now);if(n.w>now+T.tol)break;if(n.h||n.j&&n.j!==j)continue;if(d<bd){bd=d;best=n}}
    pukul(best&&!best.j?'tepuk':JALUR[j-1].k,best?.6:.35);if(!best)return;best.h=now;const pas=bd<=.085;hsl[pas?'pas':'bagus']++;hsl.kombo++;hsl.maks=Math.max(hsl.maks,hsl.kombo);hsl.skor+=(pas?100:60)+Math.min(hsl.kombo,50);
    pop.push({x:X0+LW*(j-.5),t:performance.now(),s:pas?'Pas!':'Bagus',c:JALUR[j-1].c,pas});$('#sk').textContent=hsl.skor;$('#km').textContent=hsl.kombo;if([10,25,50,75,100].includes(hsl.kombo))pop.push({x:W/2,t:performance.now(),s:hsl.kombo+' beruntun!',c:'#ffd23f',besar:1})}
  cv.onpointerdown=e=>{e.preventDefault();if(JEDA_MAIN)return;const j=Math.floor((e.clientX-cv.getBoundingClientRect().left-X0)/LW)+1;tekan(Math.min(T.lj,Math.max(1,j)))};
  const kunci=e=>{const j='dfjk'.indexOf(e.key)+1;if(j&&j<=T.lj&&!e.repeat&&!JEDA_MAIN)tekan(j)};addEventListener('keydown',kunci);
  let raf;const kotakB=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  function gambar(){raf=requestAnimationFrame(gambar);const now=IR.jam(),pn=performance.now();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    g.fillStyle='rgba(43,27,51,.86)';kotakB(X0-8,-20,LW*T.lj+16,H+40,18);g.fill();
    for(let j=0;j<T.lj;j++){const x=X0+LW*(j+.5),nyala=Math.max(0,1-(pn-kilau[j])/180);if(j){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(X0+LW*j-1,0,2,H)}
      if(nyala){g.fillStyle=JALUR[j].c;g.globalAlpha=nyala*.3;g.fillRect(X0+LW*j,0,LW,H);g.globalAlpha=1}
      const r=R*(1-.07*nyala);g.beginPath();g.arc(x,Y1+5,r+3,0,7);g.fillStyle='#160c1b';g.fill();g.beginPath();g.arc(x,Y1,r,0,7);g.fillStyle='#4a3357';g.fill();g.lineWidth=7;g.strokeStyle=JALUR[j].c;g.stroke();
      g.fillStyle='#fff';g.font=`800 ${Math.round(R*.36)}px Figtree,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(JALUR[j].n,x,Y1)}
    const sisa=t0-now;if(sisa>0){const n=Math.min(4,Math.max(1,4-Math.floor((sisa-.0001)/q)));g.fillStyle='#fff';g.font='400 120px "Titan One",sans-serif';g.globalAlpha=sisa<q*4?1:0;g.fillText(n,W/2,H*.4);g.globalAlpha=1}
    while(aw<N.length&&N[aw].w<now-T.tol){if(!N[aw].h){hsl.lewat++;hsl.kombo=0;$('#km').textContent=0}aw++}
    for(let i=N.length-1;i>=aw;i--){const n=N[i];if(n.h||n.w>now+T.jt)continue;const y=Y1-(n.w-now)/T.jt*(Y1+R);
      if(!n.j){g.fillStyle='#fff';kotakB(X0+6,y-R*.4,LW*T.lj-12,R*.8,R*.4);g.fill();g.fillStyle='#d42a45';g.font=`800 ${Math.round(R*.44)}px Figtree,sans-serif`;g.fillText('👏 TEPUK!',W/2,y+1)}
      else{const x=X0+LW*(n.j-.5),c=JALUR[n.j-1].c;g.beginPath();g.arc(x,y,R*.8,0,7);g.fillStyle=c;g.fill();g.lineWidth=4;g.strokeStyle='#fff';g.stroke();g.save();g.translate(x,y);g.beginPath();BENTUK[n.j-1](g,R);g.fillStyle='#fff';g.fill();g.restore()}}
    for(let i=pop.length-1;i>=0;i--){const o=pop[i],a=(pn-o.t)/(o.besar?1100:520);if(a>=1){pop.splice(i,1);continue}g.globalAlpha=1-a*a;
      if(o.besar){g.fillStyle=o.c;g.font='400 44px "Titan One",sans-serif';g.fillText(o.s,o.x,H*.3-a*30)}else{g.lineWidth=6*(1-a);g.strokeStyle=o.c;g.beginPath();g.arc(o.x,Y1,R*(1+a*.55),0,7);g.stroke();g.fillStyle=o.pas?'#ffd23f':'#fff';g.font=`400 ${o.pas?30:24}px "Titan One",sans-serif`;g.fillText(o.s,o.x,Y1-R-14-a*34)}g.globalAlpha=1}
    $('#pj').style.width=Math.min(100,Math.max(0,(now-t0)/(p.akhir-t0)*100))+'%'}
  gambar();BERES=()=>{cancelAnimationFrame(raf);removeEventListener('resize',ukur);removeEventListener('keydown',kunci);berhenti(p);IR=null};
  function berhentiDulu(){if(JEDA_MAIN||!DAFTAR.has(p))return;jeda(true);modal(`<h2>Istirahat dulu</h2><div class="bts"><button class="btn g" id="lj">▶ Lanjut main</button><button class="btn w" id="ul">↺ Ulang dari awal</button><button class="btn w" id="kl2">Pilih lagu lain</button></div>`);
    $('#lj').onclick=()=>{tutup();jeda(false)};$('#ul').onclick=()=>pindah(()=>mainIrama(k,tk));$('#kl2').onclick=()=>pindah(()=>pilihPanggung(ti))}}
function ajarIrama(f,batal){kepala('Panggung Irama',batal);app.innerHTML='<div class="page"></div>';const t='Bulatan berwarna turun mengikuti lagu. Pukul pad saat bulatannya tepat menutupi pad. Kalau ada tulisan Tepuk, pukul pad mana saja. Kalau terlewat tidak apa-apa, lagunya jalan terus!';
  modal(`<h2>Cara bermain</h2><svg viewBox="0 0 300 170" style="max-width:320px;margin:10px auto"><rect x="50" y="0" width="200" height="170" rx="16" fill="#2b1b33"/><path d="M150 0V170" stroke="#5a4366" stroke-width="2"/>${[[100,'#ffb81f'],[200,'#1fb5c4']].map(([x,c])=>`<circle cx="${x}" cy="128" r="33" fill="#4a3357" stroke="${c}" stroke-width="7"/>`).join('')}<g><circle cx="100" cy="128" r="27" fill="#ffb81f" stroke="#fff" stroke-width="4"/><circle cx="100" cy="128" r="13" fill="#fff"/></g><circle cx="200" cy="36" r="27" fill="#1fb5c4" stroke="#fff" stroke-width="4"/><path d="M188 24H212V48H188Z" fill="#fff"/><path d="M200 70V88M192 81L200 90L208 81" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><text x="100" y="72" fill="#ffd23f" font-size="22" font-weight="800" text-anchor="middle">Pas!</text></svg><p>${t}</p><div class="row mid"><button class="btn w" id="bc">🔊 Bacakan</button><button class="btn g" id="x">Aku siap!</button></div>`);
  on('#bc',()=>baca(t));on('#x',()=>pindah(f))}
function selesaiIrama(k,tk,h){const ti=DARI[k],nilai=(h.pas+h.bagus*.7)/h.n,b=nilai>=.82?3:nilai>=.58?2:nilai>=.2?1:0,id=k+'-'+tk,lama=S.ir[id]||0,bk=ti<5&&buka(ti+1);
  if(b)S.ir[id]=Math.max(lama,b);stat().irama++;const dapat=b?(lama?2:5)+Math.max(0,b-lama)*3:1;beri(dapat);catat('irama');if(h.pas)catat('pas',h.pas);
  sfx('menang');if(b===3)confetti();const baru=ti<5&&!bk&&buka(ti+1);
  modal(`<div class="pic kecil">${aku({g:b>1?'buka,atas':'jalan,tepuk'})}</div><h2>${['Ayo coba lagi!','Lagunya selesai!','Tepuk tangan meriah!','Penonton bersorak!'][b]}</h2><div class="stars">${bint(b)}</div>
  <div class="stat tiga"><div><b>${h.pas}</b>Pas</div><div><b>${h.bagus}</b>Bagus</div><div><b>${h.maks}</b>paling beruntun</div></div>${b<3?`<p class="soft">${h.bagus>h.pas?'Dengarkan drum besarnya, lalu pukul bersama bunyinya.':'Pukul lebih banyak bulatan untuk menambah bintang.'}</p>`:''}<p><b>🎵 +${dapat} not</b></p>${baru?`<p><b>🎪 ${TEMPAT[ti+1].n} sekarang terbuka!</b></p>`:''}
  <div class="row mid"><button class="btn w" id="ul">Main lagi</button>${b===3&&tk<2?'<button class="btn y" id="nk">Coba '+TINGKAT[tk+1].n+'</button>':''}<button class="btn g" id="nx">${baru?'Ke '+TEMPAT[ti+1].n:'Pilih lagu'}</button></div>`);
  on('#ul',()=>pindah(()=>mainIrama(k,tk)));on('#nk',()=>pindah(()=>mainIrama(k,tk+1)));on('#nx',()=>pindah(()=>pilihPanggung(baru?ti+1:ti)))}
// menyetel jeda suara: anak atau orang tua mengetuk mengikuti bunyi
function kalibrasi(){mood(null);kepala('Setel Ketukan',()=>pindah(ortu));const q=.6,n=14,t0=ac().currentTime+1;for(let i=0;i<n;i++)PUKUL.tum(actx,MASTER,t0+i*q,.7);const D=[];
  app.innerHTML=`<div class="page tgh"><h2>Ketuk bersama bunyinya</h2><p class="soft">Dengarkan beberapa ketukan dulu, lalu ketuk tombol ini tepat saat bunyi terdengar.</p><button class="ketok" id="kt">TUM</button><p id="hs" class="soft"></p></div>`;
  $('#kt').onpointerdown=()=>{const t=waktu()-(actx.outputLatency||actx.baseLatency||0)-t0,i=Math.round(t/q);if(i<2||i>=n)return;D.push((t-i*q)*1000);$('#hs').textContent=`${D.length} ketukan tercatat`};
  nanti(()=>{if(D.length<6){$('#hs').textContent='Ketukannya masih kurang. Kembali dan coba sekali lagi, ya.';return}D.sort((a,b)=>a-b);MUS.geser=Math.max(-100,Math.min(300,Math.round(D[D.length>>1]/5)*5));musSave();sfx('ok');$('#hs').innerHTML=`<b>Selesai! Ketukan disetel ${MUS.geser} milidetik.</b>`},(1+n*q+.4)*1000)}
