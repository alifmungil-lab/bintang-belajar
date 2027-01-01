// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
// akor: [jarak dari nada dasar, minor?]; mel: derajat tangga nada per ketukan 1/8, '.' = tahan
const LAGU={
 peta:{n:'🧭 Layar Terkembang',b:6,bpm:168,key:62,ins:'akordeon',ak:[[0,0],[5,0],[0,0],[7,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['5.58.8','B.BA.8','A.AC.A','9...5.','8.8A.C','D.DB.D','C.B9.7','8.....','C.CE.C','D.DF.D','C.CA.8','9.B9.7','A.AC.C','D.BD.F','E.C9.B','8...5.']},
 teluk:{n:'🥥 Goyang Kelapa',bpm:120,key:60,ins:'steel',ak:[[0,0],[5,0],[7,0],[0,0]],
  mel:['5.8. A.8A','B.A8 .6.8','7.9. B.9.','8.A8 5...','C.CA .8.A','D.B. 8.B.','9.9B .9.7','8...5.5.','A.AC .A.8','6.8. B.D.','C.B. 9.7.','8.A. C...','C.EC A.8.','D.DB .8.6','7.79 B.9.','8.5. 8...']},
 berbagi:{n:'🤝 Satu untuk Semua',b:6,bpm:160,key:65,ins:'bell',ak:[[0,0],[9,1],[5,0],[7,0],[0,0],[9,1],[7,0],[0,0]],
  mel:['8.A8.5','6.8A.8','B.8D.B','9.7B.9','C.AC.A','D.CA.8','9.B9.7','8...A.','C.CA.C','D.DA.D','F.DB.D','C.B9..','A.8A.C','D.CA.8','B.9C.B','8.....']},
 badai:{n:'⛈️ Kejar Badai',b:6,bpm:184,key:57,ins:'pluck',min:1,arp:1,ak:[[0,1],[10,0],[8,0],[7,1],[0,1],[10,0],[8,0],[0,1]],
  mel:['8.8A.C','B.B9.7','8.AC.A','9...7.','C.CE.C','D.B9.B','A.8A.C','8.....','C.AC.E','D.DB.9','C.A8.A','9.C9.7','8.AC.E','D.B9.7','6.8A.C','8...8.']},
 beo:{n:'🦜 Kicau Raja Beo',bpm:132,key:64,ins:'marimba',arp:1,ak:[[0,0],[7,0],[5,0],[7,0],[0,0],[7,0],[5,0],[0,0]],
  mel:['8.8C .C.A','9.9B .B.9','8.8B .B.D','C.B. 9.7.','C.CE .C.A','B.9. 7.9.','D.DB .8.6','8.A. 8...','A.CA .8.A','9.B9 .7.9','B.DB .8.B','C.9. C.B.','A.A8 C.C.','E.C. 9.9.','D.B. 8.6.','8.88 8...']},
 karang:{n:'🐠 Menyelam Karang',bpm:112,key:58,ins:'steel',arp:1,ak:[[0,0],[9,1],[2,1],[7,0],[0,0],[9,1],[5,0],[7,0]],
  mel:['5.8. C.A.','8.A. D...','B.9. 6.9.','7.9. C...','A.CA 8.5.','6.8. A.8.','B.D. B.8.','9.B. 9.7.','C.CA E.C.','D.A. 8.A.','9.BD .B.9','C.9. 7.9.','8.A. C.E.','D.C. A.8.','F.D. B.D.','C.B. 9.7.']},
 pelangi:{n:'🌈 Menari di Dek',b:6,bpm:176,key:67,ins:'akordeon',arp:1,ak:[[0,0],[7,0],[9,1],[5,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['8.AC.A','9.B9.7','8.A8.6','6.8B..','C.CA.C','D.FD.B','C.B9.7','8.....','E.CA.C','B.9C.9','A.8D.A','B.8B.D','C.AC.E','F.DB.D','E.CB.9','8...8.']},
 bos:{n:'⚔️ Perang Jeli',bpm:144,key:55,ins:'chip',min:1,arp:1,ak:[[0,1],[0,1],[8,0],[10,0],[0,1],[5,1],[7,1],[0,1]],
  mel:['8.88 A.8.','C.CA 8.A.','6.8A .8.6','7.9B .9.7','8.AC .E.C','D.DB .8.B','9.C. 9.7.','8...5...','C.C8 C.A.','E.EC A.C.','F.C. A.8.','D.B. 9.B.','C.AC E.C.','F.DF .D.B','C.9. C.E.','8.88 8...']},
 menang:{n:'🎉 Pesta Harta',b:6,bpm:180,key:65,ins:'steel',arp:1,ak:[[0,0],[5,0],[7,0],[0,0]],
  mel:['8.8A.C','D.DB.D','C.B9.B','A.C8..','C.CE.C','F.DB.D','E.C9.7','8.....']}
};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
for(const k in LAGU){const L=LAGU[k],sc=L.min?MIN:MAJ;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(L.b||8,'.').slice(0,L.b||8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,17)-1;return Math.floor(d/7)*12+sc[d%7]}))}
const hz=m=>440*2**((m-69)/12);
const INS={akordeon:[[1,'sawtooth',.28,.3],[1.005,'sawtooth',.2,.3],[2,'triangle',.3,.25]],marimba:[[1,'sine',1,.45],[4,'sine',.14,.08]],pluck:[[1,'triangle',1,.4],[2,'sine',.3,.2]],steel:[[1,'sine',.9,.5],[2,'triangle',.35,.3],[3,'sine',.12,.15]],chip:[[1,'square',.3,.24],[2,'triangle',.4,.2]],bell:[[1,'sine',.9,.8],[2,'triangle',.2,.5],[4,'sine',.07,.3]],bas:[[1,'triangle',1,.3],[2,'sine',.25,.15]],akor:[[1,'triangle',.7,.16]],arp:[[1,'square',.6,.07],[2,'sine',.5,.09]]};
function nada(c,dest,ins,f,t,v){for(const [m,ty,vo,de] of INS[ins]){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+de);o.connect(g).connect(dest);o.start(t);o.stop(t+de+.03)}}
function tik(c,dest,t,v,fr,d){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type='highpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function dug(c,dest,t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g).connect(dest);o.start(t);o.stop(t+.2)}
function ketuk(c,dest,L,step,t){const sd=30/L.bpm,bp=L.b||8,enam=bp===6,B=L.nada.length,bar=Math.floor(step/bp)%B,st=step%bp,lap=Math.floor(step/bp/B),[r,mi]=L.ak[bar%L.ak.length],R=L.key+r,m=L.nada[bar][st];
  if(m!=null){nada(c,dest,L.ins,hz(L.key+12+m),t,.15);if(lap%2)nada(c,dest,'bell',hz(L.key+24+m),t,.03)}
  if(enam?st%3:st%2)for(const x of [0,mi?3:4,7])nada(c,dest,'akor',hz((R+x-L.key)%12+L.key),t,.03);
  if((enam?[0,3]:[0,3,4,6]).includes(st))nada(c,dest,'bas',hz(R-24+(st===(enam?3:6)?7:0)),t,.16);
  if(enam?st===0||(st===5&&bar%2):st===0||st===4||(st===3&&bar%2))dug(c,dest,t);
  if(enam?st===3:st===2||st===6)tik(c,dest,t,.09,1800,.1);
  tik(c,dest,t,st%2?.03:.018,7000,.04);
  if(L.arp&&lap%2===0){const ar=[0,mi?3:4,7,12];for(const z of [0,.5]){const q=(st*2+z*2)%4;nada(c,dest,'arp',hz((R-L.key)%12+L.key+12+ar[q]),t+sd*z,.022)}}
  if(bar%8===7&&st>=bp-2)tik(c,dest,t+sd/2,.07,1800,.08)}
const MUS={on:true,vol:.5,pil:'auto',mood:'peta',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('bajak-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('bajak-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
let musReady=false;
function musGo(){if(!musReady)return;const want=MUS.on?(MUS.pil==='auto'?MUS.mood:MUS.pil):null;if(want===MUS.cur)return;
  const c=ac();if(MUS.bus){const b=MUS.bus;b.gain.cancelScheduledValues(0);b.gain.setTargetAtTime(0,c.currentTime,.05);setTimeout(()=>b.disconnect(),400)}
  MUS.bus=null;MUS.cur=want;if(!want)return;
  const g=c.createGain();g.gain.value=MUS.vol*.55;g.connect(c.destination);MUS.bus=g;MUS.step=0;MUS.t=c.currentTime+.12}
function mood(m){MUS.mood=m;musGo()}
setInterval(()=>{if(!MUS.bus||!actx||actx.state!=='running'||document.hidden)return;const L=LAGU[MUS.cur],bic=window.speechSynthesis&&speechSynthesis.speaking;
  MUS.bus.gain.setTargetAtTime(MUS.vol*(bic?.15:.55),actx.currentTime,.1);
  if(MUS.t<actx.currentTime)MUS.t=actx.currentTime+.05;
  while(MUS.t<actx.currentTime+.4){ketuk(actx,MUS.bus,L,MUS.step++,MUS.t);MUS.t+=30/L.bpm}},120);
document.addEventListener('visibilitychange',()=>{if(!actx)return;document.hidden?actx.suspend():actx.resume()});
addEventListener('pointerdown',()=>{if(!musReady){musReady=true;musGo()}else if(actx&&actx.state!=='running')actx.resume()});
// efek suara
function bip(f,t0,d,ty='sine',v=.16,f2){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.04)}
const tk=(t0,v,fr,d)=>{const c=ac();tik(c,c.destination,c.currentTime+t0,v,fr,d)};
function sfx(k){try{({tap:()=>bip(560,0,.06,'triangle',.08),angkat:()=>bip(380,0,.07,'triangle',.08,520),putar:()=>bip(480,0,.1,'triangle',.08,720),
  tembak:()=>{bip(170,0,.28,'triangle',.3,50);tk(0,.14,700,.16)},splat:()=>{bip(420,0,.16,'sine',.2,120);bip(260,.07,.16,'sine',.16,90);tk(0,.07,2400,.08)},
  gali:()=>{for(const t of [0,.16])tk(t,.13,1300,.1)},byur:()=>{tk(0,.12,900,.35);bip(300,0,.3,'sine',.08,90)},tukar:()=>{[1180,1320,1480].forEach((f,i)=>bip(f,i*.05,.08,'triangle',.08));bip(330,.18,.14,'triangle',.14,240)},
  ok:()=>{bip(660,0,.14);bip(990,.09,.22)},no:()=>bip(260,0,.28,'triangle',.12,170),taruh:()=>{bip(300,0,.09,'triangle',.14,200);bip(620,.06,.08,'triangle',.07)},
  koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.16)),kotak:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
// bacakan dengan suara Indonesia bawaan perangkat
function baca(html){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const d=document.createElement('div');d.innerHTML=html.replace(/<br>/g,'. ');
  const u=new SpeechSynthesisUtterance(d.textContent);u.lang='id-ID';u.rate=.92;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
