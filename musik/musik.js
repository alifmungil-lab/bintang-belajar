// Mesin musik: semua lagu panggung ciptaan sendiri, dibunyikan langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,MASTER=null,NBUF=null,JEDA_MAIN=false;
function ac(){if(!actx){actx=new (window.AudioContext||window.webkitAudioContext)();const k=actx.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;MASTER=actx.createGain();MASTER.gain.value=.95;MASTER.connect(k).connect(actx.destination)}
  if(actx.state!=='running'&&!JEDA_MAIN)actx.resume();return actx}
function derau(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
const hz=m=>440*2**((m-69)/12);

// ---------- alat bernada: p = [kelipatan nada, bentuk gelombang, keras, lama] ; sus = nada ditahan ----------
const INS={
 marimba:{p:[[1,'sine',1,.5],[4,'sine',.16,.09]]},
 gitar:{p:[[1,'triangle',1,.75],[2,'sine',.35,.35],[3,'sine',.14,.18]]},
 piano:{p:[[1,'triangle',.9,1.1],[2,'sine',.35,.7],[4,'sine',.08,.25]]},
 lonceng:{p:[[1,'sine',.8,1.3],[2.76,'sine',.28,.7],[5.4,'sine',.1,.3]]},
 steel:{p:[[1,'sine',.9,.6],[2,'triangle',.4,.35],[3,'sine',.14,.18]]},
 saron:{p:[[1,'triangle',.8,.95],[2.02,'sine',.35,.7],[5.1,'sine',.12,.16]]},
 chip:{p:[[1,'square',.32,.26],[2,'triangle',.4,.2]]},
 suling:{sus:1,p:[[1,'sine',.68],[2,'sine',.12]],vib:5,lp:3800,a:.04},
 terompet:{sus:1,p:[[1,'sawtooth',.42],[2,'square',.08]],lp:2100,a:.025},
 akordeon:{sus:1,p:[[1,'square',.2],[1.006,'sawtooth',.18],[2,'square',.07]],lp:2600,a:.03},
 biola:{sus:1,p:[[1,'sawtooth',.34],[2,'triangle',.12]],vib:5.6,lp:3000,a:.07},
 listrik:{sus:1,p:[[1,'sawtooth',.3],[1.004,'square',.16]],lp:2400,a:.008},
 bas:{p:[[1,'triangle',1,.34],[2,'sine',.4,.18],[3,'sine',.12,.1]]},
 akor:{p:[[1,'triangle',.8,.2]]},kencrung:{p:[[1,'triangle',.7,.11],[2,'square',.08,.06]]},keras:{p:[[1,'sawtooth',.4,.28]],lp:1500},
 arp:{p:[[1,'square',.5,.08],[2,'sine',.5,.09]]},gong:{p:[[1,'sine',1,2.8],[1.52,'sine',.5,1.6],[2.07,'sine',.4,1.2],[2.9,'sine',.16,.6]]},kenong:{p:[[1,'sine',.9,.9],[2.4,'sine',.2,.3]]}};
function nada(c,dest,ins,f,t,v,d=.3){const I=INS[ins];let out=dest;
  if(I.lp){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=I.lp;q.connect(dest);out=q}
  for(const [m,ty,vo,de] of I.p){const o=c.createOscillator(),g=c.createGain(),a=I.a||.005,akhir=I.sus?t+d+.09:t+de;o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+a);
    if(I.sus){g.gain.setValueAtTime(v*vo,Math.max(t+a,t+d-.02));g.gain.linearRampToValueAtTime(0,akhir)}else g.gain.exponentialRampToValueAtTime(.0004,akhir);
    if(I.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=I.vib;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*m*.009,t+.25);l.connect(lg).connect(o.frequency);l.start(t);l.stop(akhir+.02)}
    o.connect(g).connect(out);o.start(t);o.stop(akhir+.02)}}
function desis(c,dest,t,v,fr,d,ty='highpass',q=1){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=derau(c);f.type=ty;f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.4);s.stop(t+d+.02)}
function gelung(c,dest,t,f1,f2,d,v,ty='sine'){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.7);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d+.02)}
const PUKUL={
 tum:(c,o,t,v)=>{gelung(c,o,t,170,52,.24,v);gelung(c,o,t,420,150,.05,v*.4,'triangle')},
 tak:(c,o,t,v)=>{desis(c,o,t,v*.6,1500,.13);gelung(c,o,t,260,170,.1,v*.5,'triangle')},
 cing:(c,o,t,v)=>{desis(c,o,t,v*.42,6500,.32);nada(c,o,'lonceng',2350,t,v*.05)},
 tong:(c,o,t,v)=>{gelung(c,o,t,820,790,.12,v*.5,'triangle');gelung(c,o,t,1230,1190,.07,v*.22,'triangle')},
 tepuk:(c,o,t,v)=>{for(const x of [0,.012,.026])desis(c,o,t+x,v*.5,1300,x>.02?.15:.02,'bandpass',.8)},
 hat:(c,o,t,v)=>desis(c,o,t,v*.4,7500,.045),
 dut:(c,o,t,v)=>{gelung(c,o,t,78,128,.26,v);gelung(c,o,t,300,90,.04,v*.3,'triangle')},
 tung:(c,o,t,v)=>gelung(c,o,t,330,290,.16,v*.6),
 kricik:(c,o,t,v)=>desis(c,o,t,v*.35,5200,.09),
 stik:(c,o,t,v)=>gelung(c,o,t,1500,1400,.05,v*.6,'triangle')};
// bunyi pad pada permainan irama
const pukul=(k,v=.6)=>{const c=ac();PUKUL[k](c,MASTER,c.currentTime,v)};

// ---------- gaya iringan: 16 langkah per birama, x = nada dasar, o = nada kelima ----------
const GAYA={
 pop:{n:'Pop',tum:'x.....x.x.......',tak:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',b:'x.....x.x.....o.',c:'..x...x...x...x.'},
 reggae:{n:'Pantai',tum:'........x.......',tong:'........x.......',hat:'x.xxx.xxx.xxx.xx',b:'x.....x...o.x...',c:'....x.x.....x.x.'},
 keroncong:{n:'Keroncong',b:'x.......o.......',cak:'x.xxx.xxx.xxx.xx',c:'....x.......x...'},
 dangdut:{n:'Dangdut',dut:'x...........x.x.',tung:'....x..x..x.....',tak:'............x...',kricik:'..x...x...x...x.',b:'x.....x.o...x...',c:'..x...x...x...x.'},
 gamelan:{n:'Gamelan',gm:1,tung:'....x.....x.x...'},
 chip:{n:'Robot',tum:'x...x...x...x...',tak:'....x.......x...',hat:'..x...x...x...x.',b:'x.x.o.x.x.x.o.x.',arp:1},
 rock:{n:'Rock',tum:'x.....x.x.x.....',tak:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',b:'x.x.x.x.x.x.x.x.',c:'x.....x...x.....',ck:'keras'}};
const VOL={tum:.42,tak:.3,cing:.25,tong:.2,hat:.16,dut:.5,tung:.34,kricik:.24,tepuk:.3};

// ---------- 12 lagu panggung. ak = akor per birama (tingkat tangga nada); mel = 8 nada per birama, '.' = tahan ----------
const MAY=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],SLENDRO=[0,2,4,7,9],PELOG=[0,1,3,7,8];
const LAGU={
 t1:{n:'Pagi di Taman',bpm:110,key:65,ins:'marimba',g:'pop',ak:'1141415164156451',mel:'5.3.5.8. 8.7.5... 6.6.8.6. 5...3... 4.6.8.6. 5.3.5.5. 4.2.5.7. 8...8... A.A.8.6. 8.8.6... 5.8.A.8. 9...7... A.A.C.A. 8.6.8.6. 7.7.9.7. 8...8.5.'},
 t2:{n:'Kupu-Kupu Menari',bpm:118,key:62,ins:'lonceng',g:'pop',ak:'1415145141256451',mel:'3.5.8.5. 6.4.6... 5.3.5.3. 2...5... 3.5.8.9. B.A.8.6. 7.9.7.5. 8...5... 6.668.6. 5.558.5. 4.6.9.8. 7...9... A.AA8.6. 8.6.4.6. 5.7.9.7. 8.8.8...'},
 p1:{n:'Ombak Ramai',bpm:104,key:65,ins:'steel',g:'reggae',ak:'1141541511415411',mel:'5..58.5. 3..35... 6..68.6. 5...3... 7..79.7. 6..86.4. 5.3.5.8. 7...5... A..A8.A. C...8... B..BA.8. A...5... 9..9B.9. 8..A8.6. 5.6.7.8. 8...8...'},
 p2:{n:'Keroncong Pasir Putih',bpm:108,key:64,ins:'suling',g:'keroncong',ak:'1155551144115511',mel:'5...3.5. 8.....7. 7.6.5... 5....... 4...2.4. 7.....6. 6.5.3... 3....... 6...8.A. B...A.8. A...8.5. 5.....6. 7...9.B. A.9.7.5. 8....... 8.5.3...'},
 m1:{n:'Joget Pasar Malam',bpm:116,key:57,ins:'suling',min:1,g:'dangdut',ak:'1141775167114151',mel:'8.8A8.5. 8...C... B.BA8.B. A...8... 9.9B9.7. 9.A.B... C.9.5.9. 8...8... A.A.C.A. B.B.D.B. C.CA8.A. 8...5... B.BDB.8. A.8.A.C. 9.9C9.9. 8.A.8...'},
 m2:{n:'Komidi Putar',bpm:126,key:60,ins:'akordeon',min:1,g:'dangdut',ak:'1451145141516451',mel:'5.8.A.8. B.A.8... 9.C.9.5. 8...5... C.A.8.A. D.B.8.B. C.9.C.9. A...8... 8.B.D.B. C.A.8... 9.9.C.9. A.8.5... A.C.A.6. B.A.8.4. 5.9.C.9. 8...8...'},
 g1:{n:'Gending Pagi',bpm:100,key:62,ins:'saron',sc:SLENDRO,g:'gamelan',ak:'1',mel:'3.2.3.5. 6.5.3... 5.6.5.3. 2...1... 1.2.3.2. 3.5.6... 6.7.6.5. 3...3... 6.6.7.8. 7.6.5... 5.5.6.7. 6.5.3... 3.5.3.2. 1.2.3.5. 6.5.3.2. 1...1...'},
 g2:{n:'Kancil Melompat',bpm:112,key:64,ins:'saron',sc:PELOG,g:'gamelan',ak:'1',mel:'1.3.1.3. 4.5.4... 5.4.3.4. 3...1... 3.4.5.6. 5.4.3... 4.3.2.3. 1...1... 6.6.5.4. 5.5.4.3. 4.5.6.7. 6...5... 6.8.6.5. 4.5.4.3. 2.3.4.2. 1...1...'},
 l1:{n:'Bip Bop Bulan',bpm:126,key:60,ins:'chip',g:'chip',ak:'6415641564156451',mel:'6.6.8.A. 8...6... A.A.8.5. 7...9... A.AAC.A. 8.6.8.A. 8.A.8.5. 9.7.9... C.C.A.C. D...B.8. C.A.8.A. B.9.7.9. A.AAC.A. B.A.8.6. 7.7.9.7. 8...8...'},
 l2:{n:'Roket Meluncur',bpm:138,key:57,ins:'chip',min:1,g:'chip',ak:'1671167141451671',mel:'8.5.8.A. A.8.6... 9.7.9.B. A...8... C.A.C.A. A.6.8.A. B.B.9.7. 8...8... B.8.B.D. C.A.8... B.A.8.B. 9...C... C.8.A.C. A.C.A.8. 9.B.D.B. 8.8.8...'},
 r1:{n:'Ayo Juara',bpm:130,key:62,ins:'terompet',g:'rock',ak:'1144551164156451',mel:'5.558.8. A...8... 6.668.8. 6...4... 7.779.9. B...9... A.9.8.5. 8...8... A.A.8.A. 8.8.6... 8.A.C.A. 9...7... A.AAC.A. D.B.8... 9.9.7.9. 8.8.8...'},
 r2:{n:'Gitar Kilat',bpm:142,key:64,ins:'listrik',g:'rock',ak:'1564154141514151',mel:'8.8.A.8. 7.5.7.9. 8.8.A.C. B.A.8... C.C.A.8. 9.B.9.7. 8.6.4.6. 8...5... B.BBA.8. A.AA8.5. 9.99B.9. A...C... D.B.8.B. C.A.8.A. 9.7.5.7. 8.8.8...'}};
const derajat=(d,sc)=>Math.floor((d-1)/sc.length)*12+sc[(d-1)%sc.length];
for(const k in LAGU){const L=LAGU[k];L.sc=L.sc||(L.min?MIN:MAY);L.nada=L.mel.split(' ').map(b=>[...b].map(c=>c==='.'?null:derajat(parseInt(c,16),L.sc)))}

// ---------- pemutar ----------
function bunyi(c,out,L,s,t,o){const G=GAYA[L.g]||{},N=L.nada.length,bar=Math.floor(s/16)%N,st=s%16,sd=15/L.bpm,kd=o.drum;
  if(st%2===0&&o.mel!==false){const m=L.nada[bar][st/2];if(m!=null){let p=st/2+1,b=bar;while(p<8&&L.nada[b][p]==null)p++;const d=Math.min((p-st/2)*2*sd*.92,2*sd*4);for(const x of [].concat(m)){nada(c,out,L.ins,hz(L.key+x),t,.17,d);if(G.gm){nada(c,out,'saron',hz(L.key+x+12),t+sd,.035);nada(c,out,'saron',hz(L.key+x+12),t+sd*2,.03)}}}}
  if(L.dr&&st%2===0){const x=L.dr[bar][st/2];['tum','tak','cing','tong'].forEach((k,i)=>{if(x>>i&1)PUKUL[k](c,out,t,.5)})}
  for(const k in VOL)if(G[k]&&G[k][st]==='x')PUKUL[k](c,out,t,VOL[k]*kd);
  if(G.gm){if(st===0&&bar%4===0)nada(c,out,'gong',hz(L.key-22),t,.3);if(st===8)nada(c,out,'kenong',hz(L.key-12),t,.12);if(st===4||st===12)nada(c,out,'kenong',hz(L.key-5),t,.05);return}
  const r=+L.ak[bar%L.ak.length],sc=L.sc||MAY,tr=[r,r+2,r+4].map(d=>derajat(d,sc));if(L.min&&r===5)tr[1]++;
  const bw=n=>{let x=L.key-24+n%12;return x<38?x+12:x};
  if(G.b&&G.b[st]!=='.')nada(c,out,'bas',hz(bw(G.b[st]==='x'?tr[0]:tr[2])),t,.24);
  const tg=x=>{let y=L.key+x%12;return y>67?y-12:y};
  if(G.c&&G.c[st]==='x')for(const x of tr)nada(c,out,G.ck||'akor',hz(tg(x)),t,.04);
  if(G.cak&&G.cak[st]==='x')nada(c,out,'kencrung',hz(tg(tr[[0,2,1,2][st%4]])+(st%4===2?12:0)),t,.07);
  if(G.arp)nada(c,out,'arp',hz(tg(tr[[0,1,2,1][st%4]])+12),t,.025);
  if(bar%8===7&&st>=12&&G.tak&&st%2===0)PUKUL.tak(c,out,t,.18*kd)}
let PEMAIN=null; // pemutar yang sedang dipakai layar ini
const DAFTAR=new Set();
// lap = berapa kali lagu diulang (Infinity = terus)
function putar(L,o={}){const c=ac(),g=c.createGain();g.gain.value=o.vol??.8;g.connect(MASTER);
  const p={L,o:{drum:1,...o},g,s:0,sd:15/L.bpm,t0:o.t0||c.currentTime+.15,lap:o.lap||1};p.n=p.lap*L.nada.length*16;p.akhir=p.t0+p.n*p.sd;DAFTAR.add(p);isiNada();return p}
function berhenti(p){if(!p||!DAFTAR.has(p))return;DAFTAR.delete(p);if(PEMAIN===p)PEMAIN=null;const c=actx;p.g.gain.cancelScheduledValues(0);p.g.gain.setTargetAtTime(0,c.currentTime,.04);setTimeout(()=>p.g.disconnect(),500)}
function isiNada(){if(!actx||actx.state!=='running'||document.hidden)return;const now=actx.currentTime;
  for(const p of [...DAFTAR]){if(p.latar&&p.t0+p.s*p.sd<now-.2){const k=Math.ceil((now+.05-p.t0-p.s*p.sd)/p.sd);p.s+=k}
    while(p.s<p.n&&p.t0+p.s*p.sd<now+.28){const t=p.t0+p.s*p.sd;if(t>now-.05)bunyi(actx,p.g,p.L,p.s,Math.max(t,now),p.o);p.s++}
    if(p.s>=p.n&&now>p.akhir+(p.o.ekor||0)){DAFTAR.delete(p);if(PEMAIN===p)PEMAIN=null;setTimeout(()=>p.g.disconnect(),3000);p.o.usai&&p.o.usai()}}}
setInterval(isiNada,40);
// jam halus: currentTime di Safari maju per blok, jadi diratakan dengan performance.now()
let DASAR=0;function waktu(){if(!actx)return 0;const c=actx.currentTime,p=performance.now()/1000;if(actx.state!=='running')return c;const d=p-c;if(Math.abs(d-DASAR)>.05)DASAR=d;else DASAR+=(d-DASAR)*.04;return p-DASAR}
const telat=()=>(actx?.outputLatency||actx?.baseLatency||0)+(MUS.geser||0)/1000;
// ketukan yang sedang terdengar, dipakai semua gerakan di layar
function ketukan(){const p=PEMAIN||LATAR;return p&&actx?(waktu()-telat()-p.t0)/(p.sd*4):performance.now()/1000*1.85}

// ---------- musik latar ----------
const MUS={on:true,vol:.5,geser:0,mood:null};let LATAR=null,musSiap=false;
try{Object.assign(MUS,JSON.parse(localStorage.getItem('musik-latar')||'{}'),{mood:null})}catch(e){}
function musSave(){try{localStorage.setItem('musik-latar',JSON.stringify({on:MUS.on,vol:MUS.vol,geser:MUS.geser}))}catch(e){}}
function mood(k){MUS.mood=k;musGo()}
function musGo(){if(!musSiap)return;const mau=MUS.on?MUS.mood:null;if((LATAR&&LATAR.k)===mau||(!LATAR&&!mau))return;berhenti(LATAR);LATAR=null;if(!mau)return;LATAR=putar(LAGU[mau],{lap:Infinity,vol:MUS.vol*.6});LATAR.k=mau;LATAR.latar=true}
setInterval(()=>{if(LATAR&&actx){const b=window.speechSynthesis&&speechSynthesis.speaking;LATAR.g.gain.setTargetAtTime(MUS.vol*(b?.15:.6),actx.currentTime,.12)}},200);
document.addEventListener('visibilitychange',()=>{if(!actx)return;if(document.hidden)actx.suspend();else if(!JEDA_MAIN)actx.resume()});
addEventListener('pointerdown',()=>{if(!musSiap){musSiap=true;ac();musGo()}else if(actx&&actx.state!=='running'&&!JEDA_MAIN)actx.resume()},true);
// iPad baru mengizinkan suara setelah jari diangkat
for(const n of ['pointerup','click'])addEventListener(n,()=>{if(musSiap&&actx&&actx.state!=='running'&&!JEDA_MAIN&&!document.hidden)actx.resume()},true);
function jeda(y){JEDA_MAIN=y;if(actx)y?actx.suspend():actx.resume()}

// ---------- efek suara ----------
function bip(f,t0,d,ty='sine',v=.16,f2){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(MASTER);o.start(t);o.stop(t+d+.04)}
function sfx(k){try{({tap:()=>bip(560,0,.06,'triangle',.08),ok:()=>{bip(660,0,.14);bip(990,.09,.22)},no:()=>bip(260,0,.26,'triangle',.11,180),koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},
  menang:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.15));sorak()},kotak:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
function sorak(){const c=ac(),t=c.currentTime;for(let i=0;i<26;i++)PUKUL.tepuk(c,MASTER,t+.1+Math.random()*1.7,.07+Math.random()*.07)}
function baca(html){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const d=document.createElement('div');d.innerHTML=html.replace(/<br>/g,'. ');
  const u=new SpeechSynthesisUtterance(d.textContent);u.lang='id-ID';u.rate=.92;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
