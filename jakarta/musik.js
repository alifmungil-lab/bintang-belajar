// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
// akor: [jarak dari nada dasar, minor?]; mel: urutan nada dalam tangga nada (sc) per ketukan 1/8, '.' = tahan
// Semua melodi karangan sendiri. Lagu Pesta Betawi memakai tangga nada lima nada, tetapi bukan lagu daerah yang sudah ada.
const MAJ=[0,2,4,5,7,9,11],LIMA=[0,2,4,7,9],MIN=[0,2,3,5,7,8,10];
const LAGU={
 kota:{n:'🌆 Pagi di Jakarta',bpm:132,key:62,ins:'marimba',sc:MAJ,ak:[[0,0],[9,1],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0]],
  mel:['3.35 8.5.','6.65 3...','4.46 A.8.','9.7. 5...','A.A9 8.5.','6.8. C.A.','B.A8 6.8.','9...9.A.','C.CA 8.A.','A.86 8...','B.BA 6.8.','9.B. 9.7.','C.CA E.C.','A.8. 6.8.','6.A. 9.7.','8.58 8...']},
 betawi:{n:'🎏 Pesta Betawi',bpm:138,key:60,ins:'pluck',sc:LIMA,tifa:1,ak:[[0,0],[0,0],[9,1],[7,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['6.64 6.8.','9.98 6...','5.57 A.9.','4.5. 7.5.','8.86 8.9.','B.96 5.6.','7.74 5.7.','6...4.6.','B.B9 B.D.','B.98 6.8.','A.A8 A.C.','9.7. 9...','D.DB 9.B.','A.86 8.A.','9.97 4.7.','6...6...']},
 rel:{n:'🚆 Kereta Melaju',bpm:150,key:57,ins:'chip',sc:MAJ,ak:[[0,0],[0,0],[5,0],[5,0],[9,1],[7,0],[5,0],[7,0]],
  mel:['1358 5.8.','A.8. 5...','468B 8.6.','8.6. 4...','6.8A C.A.','9.7. B.9.','8.6. A.8.','7.9. B...','C.C. A.8.','C.E. C...','D.B. 8.B.','D.C. B...','A.CA 8.6.','9.BD B.9.','8.A. B.A.','9.8. 7...']},
 ombak:{n:'⛴️ Ombak Seribu',bpm:122,key:65,ins:'steel',sc:MAJ,uk:1,ak:[[0,0],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['5..8 A.8.','6..8 B...','9..7 B.9.','8..5 3...','C..A 8.A.','B..A 8.6.','7.79 B.9.','A...8...','E..C A.C.','D..B 8.B.','B..9 7.9.','A..8 5...','8..A C.E.','D..C B.A.','9.9A B.9.','8...8...']},
 main:{n:'🎮 Gesit Gembira',bpm:146,key:64,ins:'chip',sc:MAJ,ak:[[0,0],[5,0],[0,0],[7,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['5.58 5.8.','A.8. 6.4.','3.58 A.5.','9.7. 5...','A.AC A.8.','B.BA 8.6.','7.9. B.9.','8...5...','C.C8 A.C.','D.B. A.8.','C.A8 5.8.','9.B. D...','E.EC A.C.','D.DB 8.A.','9.79 B.7.','8.8. 8...']},
 siaga:{n:'🦺 Tenang dan Siap',bpm:112,key:60,ins:'bell',sc:MAJ,tifa:1,ak:[[0,0],[7,0],[9,1],[5,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['5...8...','7.8. 9...','A...8.6.','8.6. 4...','5.8. A.C.','B.A. 8...','9...7.9.','8.......','C...A.8.','9.A. B...','A.8. 6.8.','6.8. A...','C.A. 8.5.','6.8. B.A.','9.7. 5.7.','8.......']},
 menang:{n:'🎉 Sorak Jakarta',bpm:134,key:62,ins:'marimba',sc:MAJ,ak:[[0,0],[5,0],[7,0],[0,0]],
  mel:['8.88 A.C.','D.B. 8.B.','B.9B D.B.','C...A.8.','C.CA C.E.','D.DB A.B.','9.B. D.9.','C.8. 8...']}
};
for(const k in LAGU){const L=LAGU[k],sc=L.sc,z=sc.length;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(8,'.').slice(0,8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,16)-1;return Math.floor(d/z)*12+sc[d%z]}))}
const hz=m=>440*2**((m-69)/12);
const INS={marimba:[[1,'sine',1,.45],[4,'sine',.14,.08]],pluck:[[1,'triangle',1,.4],[2,'sine',.3,.2]],steel:[[1,'sine',.9,.5],[2,'triangle',.35,.3],[3,'sine',.12,.15]],chip:[[1,'square',.3,.24],[2,'triangle',.4,.2]],bell:[[1,'sine',.9,.8],[2,'triangle',.2,.5],[4,'sine',.07,.3]],gangsa:[[1,'triangle',.7,.55],[2.76,'sine',.22,.3],[5.4,'sine',.06,.12]],gong:[[1,'sine',1,1.6],[1.5,'sine',.35,1.1],[2.1,'sine',.18,.7]],bas:[[1,'triangle',1,.3],[2,'sine',.25,.15]],akor:[[1,'triangle',.7,.16]]};
function nada(c,dest,ins,f,t,v){for(const [m,ty,vo,de] of INS[ins]){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+de);o.connect(g).connect(dest);o.start(t);o.stop(t+de+.03)}}
function tik(c,dest,t,v,fr,d){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type='highpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function dug(c,dest,t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g).connect(dest);o.start(t);o.stop(t+.2)}
// tifa: gendang kulit, t = tinggi nadanya
function tifa(c,dest,t,f,v){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*1.5,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(dest);o.start(t);o.stop(t+.18)}
const TIFA=[[95,.26],0,[190,.12],[150,.16],[95,.22],0,[190,.14],[210,.1]];
function ketuk(c,dest,L,step,t){const sd=30/L.bpm,B=L.nada.length,bar=Math.floor(step/8)%B,st=step%8,lap=Math.floor(step/8/B),[r,mi]=L.ak[bar%L.ak.length],R=L.key+r,m=L.nada[bar][st];
  if(m!=null){nada(c,dest,L.ins,hz(L.key+12+m-(L.sc.length===5&&m>21?12:0)),t,.15);if(lap%2)nada(c,dest,'bell',hz(L.key+24+m-(L.sc.length===5&&m>14?12:0)),t,.025)}
  if(L.gong){const n=L.sc[(step*3+bar)%5];nada(c,dest,'gangsa',hz(L.key+12+n),t,.035);if(st===0&&bar%4===0)nada(c,dest,'gong',hz(L.key-24),t,.26);else if(st===0||st===4)nada(c,dest,'gong',hz(L.key-12+(st?7:0)),t,.09)}
  else{if(L.uk?[1,3,4,5,7].includes(st):st%2===1)for(const x of [0,mi?3:4,7])nada(c,dest,L.uk?'pluck':'akor',hz((R+x-L.key)%12+L.key),t,L.uk?.026:.03);
    if([0,3,4,6].includes(st))nada(c,dest,'bas',hz(R-24+(st===6?7:0)),t,.16)}
  if(L.tifa||L.gong){const x=TIFA[st];if(x)tifa(c,dest,t,x[0],x[1]*(L.gong?.7:1));if(bar%4===3&&st>4)tifa(c,dest,t+sd/2,170,.1)}
  else{if(st===0||st===4||(st===3&&bar%2))dug(c,dest,t);if(st===2||st===6)tik(c,dest,t,.09,1800,.1);if(bar%8===7&&st>=6)tik(c,dest,t+sd/2,.07,1800,.08)}
  tik(c,dest,t,st%2?.03:.018,7000,.04)}
const MUS={on:true,pelan:false,vol:.5,pil:'auto',mood:'kota',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('jakarta-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('jakarta-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
let musReady=false;
function musGo(){if(!musReady)return;const want=MUS.on?(MUS.pil==='auto'?MUS.mood:MUS.pil):null;if(want===MUS.cur)return;
  const c=ac();if(MUS.bus){const b=MUS.bus;b.gain.cancelScheduledValues(0);b.gain.setTargetAtTime(0,c.currentTime,.05);setTimeout(()=>b.disconnect(),400)}
  MUS.bus=null;MUS.cur=want;if(!want)return;
  const g=c.createGain();g.gain.value=MUS.vol*.55;g.connect(c.destination);MUS.bus=g;MUS.step=0;MUS.t=c.currentTime+.12}
function mood(m){MUS.mood=m;musGo()}
setInterval(()=>{if(!MUS.bus||!actx||actx.state!=='running'||document.hidden)return;const L=LAGU[MUS.cur],bic=window.speechSynthesis&&speechSynthesis.speaking;
  MUS.bus.gain.setTargetAtTime(MUS.vol*(bic||MUS.pelan?.13:.55),actx.currentTime,.1);
  if(MUS.t<actx.currentTime)MUS.t=actx.currentTime+.05;
  while(MUS.t<actx.currentTime+.4){ketuk(actx,MUS.bus,L,MUS.step++,MUS.t);MUS.t+=30/L.bpm}},120);
document.addEventListener('visibilitychange',()=>{if(!actx)return;document.hidden?actx.suspend():actx.resume()});
addEventListener('pointerdown',()=>{if(!musReady){musReady=true;musGo()}else if(actx&&actx.state!=='running')actx.resume()});
// efek suara
function bip(f,t0,d,ty='sine',v=.16,f2){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.04)}
const kresek=(v,f,d)=>tik(ac(),ac().destination,ac().currentTime,v,f,d);
function sfx(k){try{({tap:()=>bip(560,0,.06,'triangle',.08),ok:()=>{bip(660,0,.14);bip(990,.09,.22)},no:()=>bip(260,0,.28,'triangle',.12,170),
  tukar:()=>{bip(380,0,.07,'triangle',.1,520)},cemplung:()=>{bip(700,0,.16,'sine',.15,220);kresek(.05,1200,.1)},aduk:()=>kresek(.1,1500,.12),jepret:()=>{kresek(.2,2600,.05);setTimeout(()=>kresek(.14,3400,.06),80);bip(1320,.1,.18,'triangle',.08)},
  pintu:()=>{bip(880,0,.12,'sine',.1);bip(660,.14,.2,'sine',.1)},bel:()=>{bip(988,0,.16,'triangle',.14);bip(784,.17,.3,'triangle',.14)},terbang:()=>{bip(180,0,.9,'triangle',.07,420);kresek(.05,700,.7)},buka:()=>bip(480,0,.1,'triangle',.08,720),koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},cap:()=>{bip(150,0,.2,'triangle',.3,60);kresek(.2,500,.1)},
  menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.15)),peti:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
const nadaTari=i=>{try{bip([392,523,659,784][i%4],0,.32,'triangle',.2)}catch(e){}};
// gemuruh pelan untuk simulasi gempa
const gemuruh=()=>{try{for(let i=0;i<4;i++)bip(58+i*5,i*.16,.24,'triangle',.13,42)}catch(e){}};
// bacakan dengan suara Indonesia bawaan perangkat
function baca(teks){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(teks);u.lang='id-ID';u.rate=.92;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
