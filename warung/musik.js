// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio). Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
// akor: [jarak dari nada dasar, minor?]; mel: derajat tangga nada per ketukan 1/8, '.' = tahan
const LAGU={
 buka:{n:'🏪 Buka Warung',bpm:118,key:60,ins:'marimba',ir:'pop',ak:[[0,0],[9,1],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0]],
  mel:['8.8A .8.5','6.68 .A..','8.6. 4.6.','7.9. 7...','8.8A .C.A','A.8. 6.8.','4.68 .A.8','9.7. 5...','C.CA .8.A','A.A8 .6.8','8.A8 6.4.','7.9B .9..','C.A. 8.A.','A.C. A.8.','6.8A .8.6','7.9. 8...']},
 jajan:{n:'🍩 Jajan Yuk',bpm:126,key:62,ins:'pluck',ir:'samba',ak:[[0,0],[0,0],[7,0],[7,0],[5,0],[0,0],[7,0],[0,0]],
  mel:['5.8. 8.A8','C.A. 8...','7.9. 9.B9','D.B. 9...','A.8A .8.6','8.5. 8.A.','9.97 .9.B','8...5...','C.C. A.C.','A.8. 5.8.','B.B. 9.B.','9.7. 5.7.','6.8. A.8.','C.A. 8.A.','B.9. 7.9.','8.8. 8...']},
 sembako:{n:'🥁 Goyang Sembako',bpm:134,key:57,ins:'suling',ir:'koplo',min:1,ak:[[0,1],[5,1],[10,0],[3,0],[8,0],[5,1],[7,0],[0,1]],
  mel:['8.8A C.A.','B.A. 8.6.','9.9B D.B.','A.9. 7...','A.A8 6.8.','8.B. A.8.','9.7. 5.7.','8.......','C.CB A.C.','B.D. B.A.','B.9. 7.9.','A.CA .7..','8.A. C.A.','B.A8 .6.8','9.B. 9.7.','8...5.8.']},
 buah:{n:'🍉 Buah Segar',bpm:122,key:65,ins:'steel',ir:'samba',ak:[[0,0],[5,0],[0,0],[7,0],[0,0],[5,0],[7,0],[0,0]],
  mel:['8.A. .C.A','A.8. .6..','8.5. .8.A','9.7. .9..','C.A. .8.A','D.C. .A..','B.9. .7.9','8.......','5.58 .8.A','6.68 .8.A','8.8A .A.C','B.9. 7...','C.CA .A.8','A.A8 .8.6','7.79 .9.B','8...8...']},
 makan:{n:'🍜 Dapur Ngebul',bpm:130,key:60,ins:'chip',ir:'koplo',ak:[[9,1],[5,0],[7,0],[0,0],[9,1],[2,1],[7,0],[0,0]],
  mel:['A.AC .A.8','8.A. 6.8.','9.9B .9.7','8.A. 8.5.','A.C. A.8.','9.B. D.B.','9.7. 9.B.','8.......','6.8. A.8.','6.68 .A..','7.9. B.9.','C.A. 8...','A.AC .E.C','B.D. B.9.','9.B9 .7.9','8...8...']},
 mainan:{n:'🧸 Parade Mainan',bpm:128,key:64,ins:'bell',ir:'pop',ak:[[0,0],[5,0],[7,0],[0,0],[9,1],[5,0],[7,0],[0,0]],
  mel:['8.5. 8.A.','A.8. 6...','9.7. 9.B.','A.8. 5...','C.C. A.8.','A.A. 8.6.','7.9. B.9.','8...8...','C.A8 A.C.','D.C. A.8.','B.97 9.B.','C.A. 8...','A.CA 8.A.','8.A8 6.8.','9.B. 9.7.','8...5...']},
 malam:{n:'🎡 Pasar Malam',bpm:136,key:55,ins:'suling',ir:'koplo',min:1,ak:[[0,1],[8,0],[10,0],[0,1],[5,1],[0,1],[7,0],[0,1]],
  mel:['5.8. A.C.','A.8. 6.8.','9.B. D.B.','C.A. 8...','B.BD .B.A','A.C. A.8.','9.B. 9.7.','8...5...','C.CE .C.A','D.C. A.8.','D.B. 9.B.','C.CA .8..','B.D. B.A.','C.A. 8.A.','9.7. 9.B.','8.......']},
 tutup:{n:'🎉 Dagangan Habis',bpm:122,key:67,ins:'steel',ir:'samba',ak:[[0,0],[5,0],[7,0],[0,0]],
  mel:['5.8. A.C.','D.C. A.8.','9.B. 9.7.','8.A. C...','C.A. C.A.','A.D. A.8.','B.9. 7.9.','8...8...']}
};
const IRAMA={pop:'D...t...D.D.t..t',samba:'D..td.t.D..td.tt',koplo:'D.tkd.tkD.tkdktt'};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
for(const k in LAGU){const L=LAGU[k],sc=L.min?MIN:MAJ;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(8,'.').slice(0,8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,16)-1;return Math.floor(d/7)*12+sc[d%7]}))}
const hz=m=>440*2**((m-69)/12);
const INS={marimba:[[1,'sine',1,.45],[4,'sine',.14,.08]],pluck:[[1,'triangle',1,.4],[2,'sine',.3,.2]],steel:[[1,'sine',.9,.5],[2,'triangle',.35,.3],[3,'sine',.12,.15]],chip:[[1,'square',.3,.24],[2,'triangle',.4,.2]],bell:[[1,'sine',.9,.8],[2,'triangle',.2,.5],[4,'sine',.07,.3]],suling:[[1,'triangle',.85,.42],[2,'sine',.32,.3],[3,'sine',.08,.2]],bas:[[1,'triangle',1,.3],[2,'sine',.25,.15]],akor:[[1,'triangle',.7,.16]]};
function nada(c,dest,ins,f,t,v){for(const [m,ty,vo,de] of INS[ins]){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+de);o.connect(g).connect(dest);o.start(t);o.stop(t+de+.03)}}
function tik(c,dest,t,v,fr,d){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type='highpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function dug(c,dest,t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g).connect(dest);o.start(t);o.stop(t+.2)}
function dung(c,dest,t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(290,t+.07);g.gain.setValueAtTime(.11,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g).connect(dest);o.start(t);o.stop(t+.15)}
function ketuk(c,dest,L,step,t){const sd=30/L.bpm,B=L.nada.length,bar=Math.floor(step/8)%B,st=step%8,lap=Math.floor(step/8/B),[r,mi]=L.ak[bar%L.ak.length],R=L.key+r,m=L.nada[bar][st];
  if(m!=null){nada(c,dest,L.ins,hz(L.key+12+m),t,.15);if(lap%2)nada(c,dest,'bell',hz(L.key+24+m),t,.03)}
  if(st%2===1)for(const x of [0,mi?3:4,7])nada(c,dest,'akor',hz((R+x-L.key)%12+L.key),t,.03);
  if([0,3,4,6].includes(st))nada(c,dest,'bas',hz(R-24+(st===6?7:0)),t,.16);
  const ir=IRAMA[L.ir];for(const h of [0,1]){const k=ir[st*2+h],w=t+h*sd/2;if(k==='D')dug(c,dest,w);else if(k==='d')dung(c,dest,w);else if(k==='t')tik(c,dest,w,.08,1700,.08);else if(k==='k')tik(c,dest,w,.035,2600,.04)}
  tik(c,dest,t,st%2?.028:.016,7000,.04);
  if(bar%8===7&&st>=6)dung(c,dest,t+sd/2)}
const MUS={on:true,vol:.5,pil:'auto',mood:'buka',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('warung-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('warung-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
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
  ambil:()=>bip(420,0,.09,'triangle',.12,640),taruh:()=>bip(520,0,.1,'triangle',.1,300),kertas:()=>tik(ac(),ac().destination,ac().currentTime,.1,3000,.09),
  bel:()=>{bip(1320,0,.35,'sine',.1);bip(1046,.16,.45,'sine',.1)},koin:()=>{bip(1180,0,.07,'triangle',.1);bip(1570,.07,.2,'triangle',.1)},
  laci:()=>{tik(ac(),ac().destination,ac().currentTime,.12,1500,.12);bip(1568,.08,.35,'triangle',.12);bip(2093,.14,.4,'sine',.08)},
  menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>bip(f,i*.12,.3,'triangle',.16)),peti:()=>{bip(200,0,.3,'triangle',.14,420);[784,988,1175,1568].forEach((f,i)=>bip(f,.35+i*.09,.35,'sine',.13))}})[k]()}catch(e){}}
// bacakan dengan suara Indonesia bawaan perangkat
function baca(html){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const d=document.createElement('div');d.innerHTML=html.replace(/<br>/g,'. ');
  const u=new SpeechSynthesisUtterance(d.textContent.replace(/Rp([\d.]*\d)/g,(_,x)=>x.replace(/\./g,'')+' rupiah').replace(/(\d)\.(?=\d{3})/g,'$1').replace(/×/g,' kali ').replace(/→/g,', ').replace(/ = /g,' sama dengan ').replace(/−/g,' dikurangi ').replace(/ \+ /g,' ditambah '));u.lang='id-ID';u.rate=.92;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;speechSynthesis.speak(u)}
