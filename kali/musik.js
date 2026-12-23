// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
// akor: [jarak dari nada dasar, minor?]; mel: derajat tangga nada per ketukan 1/8, '.' = tahan
const LAGU={
 peta:{n:'🗺️ Ayo Berangkat',bpm:116,key:60,ins:'marimba',ak:[[0,0],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['5.35 8.5.','6.46 8.6.','7.57 9.7.','8...5...','6.68 A.8.','6.46 8.6.','5.67 9.7.','8.......','8.9A .98.','6.8. 6.4.','5.7. 9.B.','A.9.8...','6.8A .86.','4.6. 8.A.','9.8.7.9.','8.......']},
 hutan:{n:'⚔️ Serbu Monster',bpm:132,key:62,ins:'pluck',ak:[[9,1],[5,0],[0,0],[7,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['6.68 .6A.','8.6. 4.6.','5.58 .5A.','9.7. 5.7.','6.68 .AC.','A.8. 6.8.','7.79 .B9.','8.......','A.AC .A8.','6.8A .86.','8.8A .85.','7.9B .97.','A.8. A.C.','8.6. 8.A.','9.B. 9.7.','8.......']},
 pantai:{n:'🏝️ Pesta Pantai',bpm:124,key:65,ins:'steel',ak:[[0,0],[0,0],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0]],
  mel:['8..5 .58.','A..8 .5..','6..8 .A8.','7..9 .7..','8..5 .58.','A..C .A..','8..6 .46.','7.8.9...','C..A .8A.','A..8 .5..','A..8 .6..','9..7 .5..','8.A. C.A.','C.A. 8.6.','6.8. A.8.','9.7.5...']},
 gua:{n:'🤖 Robot Riang',bpm:128,key:57,ins:'chip',ak:[[0,1],[8,0],[3,0],[10,0],[0,1],[8,0],[10,0],[0,1]],min:1,
  mel:['1.35 8.5.','3.6. 8.6.','5.7. A.7.','4.7. 9.7.','8.A8 5.8.','6.8. A.8.','7.9. B.9.','8.......','8.8. A.8.','A.A8 6.8.','A.7. 5.7.','9.7. 4.7.','8.5. 8.A.','C.A. 8.6.','9.B9 7.9.','8.......']},
 raja:{n:'👑 Lawan Raja',bpm:144,key:55,ins:'chip',ak:[[0,1],[0,1],[8,0],[10,0],[0,1],[5,1],[10,0],[0,1]],min:1,
  mel:['1.1. 5.1.','8.7. 5.3.','6.6. 8.6.','7.9. 7.4.','8.8. A.8.','B.A. 8.6.','9.7. 9.B.','8.......','C.CA 8.A.','8.85 3.5.','A.A8 6.8.','9.97 4.7.','A.C. A.8.','8.B. A.8.','7.9. B.9.','8...5...']},
 menang:{n:'🎉 Pesta Bintang',bpm:120,key:64,ins:'bell',ak:[[0,0],[9,1],[5,0],[7,0]],
  mel:['5.8. A.8.','6.8. C.A.','A.8. 6.8.','7.9. B...','C.A. 8.A.','A.C. A.8.','8.A8 6.4.','5.7. 8...']}
};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
for(const k in LAGU){const L=LAGU[k],sc=L.min?MIN:MAJ;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(8,'.').slice(0,8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,16)-1;return Math.floor(d/7)*12+sc[d%7]}))}
const hz=m=>440*2**((m-69)/12);
const INS={marimba:[[1,'sine',1,.45],[4,'sine',.14,.08]],pluck:[[1,'triangle',1,.4],[2,'sine',.3,.2]],steel:[[1,'sine',.9,.5],[2,'triangle',.35,.3],[3,'sine',.12,.15]],chip:[[1,'square',.3,.24],[2,'triangle',.4,.2]],bell:[[1,'sine',.9,.8],[2,'triangle',.2,.5],[4,'sine',.07,.3]],bas:[[1,'triangle',1,.3],[2,'sine',.25,.15]],akor:[[1,'triangle',.7,.16]]};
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
  if(bar%8===7&&st>=6)tik(c,dest,t+sd/2,.07,1800,.08)}
const MUS={on:true,vol:.5,pil:'auto',mood:'peta',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('kali-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('kali-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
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
function sfx(k){try{({tap:()=>bip(560,0,.06,'triangle',.08),ok:()=>{bip(660,0,.14);bip(990,.09,.22)},no:()=>bip(260,0,.28,'triangle',.12,170),
  hit:()=>{bip(700,0,.18,'square',.04,180);tik(ac(),ac().destination,ac().currentTime,.16,900,.14)},
  super:()=>{[523,659,784,1047,1319].forEach((f,i)=>bip(f,i*.05,.2,'triangle',.12))},koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},
  menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.16)),peti:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
// bacakan dengan suara Indonesia bawaan perangkat
function baca(html){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const d=document.createElement('div');d.innerHTML=html.replace(/<br>/g,'. ');
  const u=new SpeechSynthesisUtterance(d.textContent.replace(/×/g,' kali ').replace(/ = /g,' sama dengan ').replace(/−/g,' dikurangi ').replace(/ \+ /g,' ditambah ').replace(/…\?/g,'berapa?'));u.lang='id-ID';u.rate=.92;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
