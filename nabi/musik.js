// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
// akor: [jarak dari nada dasar, minor?]; mel: derajat tangga nada per ketukan 1/8, '.' = tahan
const LAGU={
 peta:{n:'🌟 Jalan Para Nabi',bpm:116,key:60,ins:'pluck',arp:1,ak:[[0,0],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['5.8. A...','A.B. C.A.','9.B. 9.7.','8...8...','C..B A.C.','A.8. 6...','7.9. B.9.','8.9. A...','C.A. C.E.','D.C. A...','B.D. B.9.','A...8...','C.CB A.8.','6.8. A.8.','9.B. D.B.','C...8...']},
 cerita:{n:'📖 Dengarkan Kisah',bpm:96,key:62,ins:'marimba',ak:[[0,0],[9,1],[5,0],[7,0]],
  mel:['8...A.C.','A...8...','6.8. A...','9...7...','A.C. E...','C...A.C.','D.C. A.8.','9.B. 9...']},
 padang:{n:'🐪 Kafilah di Padang Pasir',bpm:108,key:57,ins:'pluck',hij:1,ak:[[0,0],[0,0],[1,0],[0,0],[5,1],[1,0],[0,0],[0,0]],
  mel:['8.9. A.9.','8...5.8.','9.A. B.A.','A.9. 8...','B.C. D.C.','B.A. 9...','A.B. A.9.','8...8...','C.C. B.A.','C.B. A...','D.C. B.9.','A.9. 8...','F.D. B.D.','D.B. 9.B.','A.9. A.B.','8.8. 8...']},
 kuis:{n:'💡 Ayo Mengingat',bpm:122,key:64,ins:'steel',arp:1,ak:[[0,0],[7,0],[5,0],[0,0],[0,0],[9,1],[7,0],[0,0]],
  mel:['8.A. C.A.','B.D. 9...','A.C. 6.8.','8.A. 8...','C.E. C.A.','E.C. A...','9.B. D.B.','C...C...','5.8. 8.A.','7.B. 9.B.','A.F. C.A.','A.8. A...','E.D. C.A.','C.A. 6.8.','B.9. 7.9.','8...8...']},
 main:{n:'🪁 Main Bersama',bpm:130,key:58,ins:'steel',arp:1,ak:[[0,0],[5,0],[0,0],[7,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['8.8A C.A.','D.C. A...','C.A8 A.C.','B.9. 7...','5.8A C.E.','F.D. C.A.','B.D. 9.B.','8.A. 8...','E.EC A.C.','D.DC A.F.','E.C. A.8.','9.B. D...','C.CA 8.A.','6.A. C.D.','D.B. 9.7.','8.8. 8...']},
 lentera:{n:'🏮 Lentera Malam',bpm:104,key:55,ins:'bell',arp:1,min:1,ak:[[0,1],[5,1],[8,0],[7,0],[0,1],[3,0],[7,0],[0,1]],
  mel:['8...A.C.','B.D. B...','A.C. 6...','9.B. 9...','C.E. C.A.','A.C. E...','D.B. 9.7.','8...8...']},
 menang:{n:'🎉 Alhamdulillah',bpm:126,key:65,ins:'steel',arp:1,ak:[[0,0],[5,0],[7,0],[0,0]],
  mel:['C.CA C.E.','F.D. C.A.','B.D. 9.B.','C...C...','E.EC E.F.','F.F. D.C.','D.B. D.B.','C.C. C...']}
};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],HIJ=[0,1,4,5,7,8,10];
for(const k in LAGU){const L=LAGU[k],sc=L.hij?HIJ:L.min?MIN:MAJ;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(8,'.').slice(0,8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,16)-1;return Math.floor(d/7)*12+sc[d%7]}))}
const hz=m=>440*2**((m-69)/12);
const INS={marimba:[[1,'sine',1,.45],[4,'sine',.14,.08]],pluck:[[1,'triangle',1,.4],[2,'sine',.3,.2]],steel:[[1,'sine',.9,.5],[2,'triangle',.35,.3],[3,'sine',.12,.15]],chip:[[1,'square',.3,.24],[2,'triangle',.4,.2]],bell:[[1,'sine',.9,.8],[2,'triangle',.2,.5],[4,'sine',.07,.3]],bas:[[1,'triangle',1,.3],[2,'sine',.25,.15]],akor:[[1,'triangle',.7,.16]],arp:[[1,'square',.6,.07],[2,'sine',.5,.09]]};
function nada(c,dest,ins,f,t,v){for(const [m,ty,vo,de] of INS[ins]){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+de);o.connect(g).connect(dest);o.start(t);o.stop(t+de+.03)}}
function tik(c,dest,t,v,fr,d){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type='highpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function dug(c,dest,t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g).connect(dest);o.start(t);o.stop(t+.2)}
function ketuk(c,dest,L,step,t){const sd=30/L.bpm,B=L.nada.length,bar=Math.floor(step/8)%B,st=step%8,lap=Math.floor(step/8/B),[r,mi]=L.ak[bar%L.ak.length],R=L.key+r,m=L.nada[bar][st];
  if(m!=null){nada(c,dest,L.ins,hz(L.key+12+m),t,.15);if(lap%2)nada(c,dest,'bell',hz(L.key+24+m),t,.03)}
  if(st%2===1)for(const x of [0,mi?3:4,7])nada(c,dest,'akor',hz((R+x-L.key)%12+L.key),t,.03);
  if([0,3,4,6].includes(st))nada(c,dest,'bas',hz(R-24+(st===6?7:0)),t,.16);
  if(st===0||st===4||(st===3&&bar%2))dug(c,dest,t);
  if(st===2||st===6)tik(c,dest,t,.09,1800,.1);
  tik(c,dest,t,st%2?.03:.018,7000,.04);
  if(L.arp&&lap%2===0){const ar=[0,mi?3:4,7,12];for(const z of [0,.5]){const q=(st*2+z*2)%4;nada(c,dest,'arp',hz((R-L.key)%12+L.key+12+ar[q]),t+sd*z,.022)}}
  if(bar%8===7&&st>=6)tik(c,dest,t+sd/2,.07,1800,.08)}
const MUS={on:true,vol:.5,pil:'auto',mood:'peta',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('nabi-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('nabi-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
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
let SFXON=true;
function bip(f,t0,d,ty='sine',v=.16,f2){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.04)}
function sfx(k){try{({tap:()=>bip(560,0,.06,'triangle',.08),benda:()=>{bip(300,0,.08,'triangle',.1,420);bip(420,.08,.1,'triangle',.08,300)},
  temu:()=>[660,880,1175].forEach((f,i)=>bip(f,i*.07,.22,'triangle',.14)),kertas:()=>{const c=ac();tik(c,c.destination,c.currentTime,.14,2600,.12);tik(c,c.destination,c.currentTime+.09,.09,3600,.1)},
  cap:()=>{bip(150,0,.16,'triangle',.3,70);const c=ac();tik(c,c.destination,c.currentTime,.16,900,.09)},ok:()=>{bip(660,0,.14);bip(990,.09,.22)},no:()=>bip(260,0,.28,'triangle',.12,170),
  koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.16)),kotak:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
// bacakan dengan suara Indonesia bawaan perangkat
const lafal=t=>t.replace(/a\.s\./g,'alaihissalam').replace(/saw\./g,'shallallahu alaihi wasallam').replace(/Ba’l/g,'Baal').replace(/[“”]/g,'').replace(/’/g,'');
function baca(html,habis){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const d=document.createElement('div');d.innerHTML=html.replace(/<br>/g,'. ');
  const u=new SpeechSynthesisUtterance(lafal(d.textContent));u.lang='id-ID';u.rate=.9;if(habis)u.onend=habis;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
