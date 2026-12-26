// Lagu ciptaan sendiri, dibuat langsung oleh aplikasi (Web Audio): rebana dan petikan lembut. Tidak ada berkas suara.
let actx=null,NBUF=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function nbuf(c){if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NBUF}
const HJZ=[0,1,4,5,7,8,10],MIN=[0,2,3,5,7,8,10],MAJ=[0,2,4,5,7,9,11];
// mel: nada dalam tangga nada per ketukan 1/8, '.' = tahan. Semua melodi karangan sendiri.
const LAGU={
 fajar:{n:'🌅 Fajar di Gurun',bpm:104,key:62,ins:'petik',sc:HJZ,ak:[0,0,5,0,0,5,1,0],mel:['5.6. 5.4.','3.4. 5...','6.5. 4.3.','4.3. 2.1.','1.3. 5.5.','6.8. 6.5.','4.5. 4.2.','1.......','8.7. 6.5.','6.7. 8...','6.8. 6.5.','5.4. 3...','5.6. 8.6.','5.6. 4.3.','2.3. 4.2.','1.......']},
 kafilah:{n:'🐪 Kafilah Berjalan',bpm:116,key:57,ins:'petik',sc:MIN,ak:[0,0,5,7,0,5,7,0],mel:['1.35 5.4.','3.45 5...','6.68 6.5.','4.5. 2...','1.35 8.7.','6.8. 6.5.','4.43 2.4.','1.......','8.8A 8.7.','6.7. 8.5.','6.86 5.4.','5.4. 2...','3.35 6.5.','6.8. A.8.','7.75 4.2.','1.......']},
 kota:{n:'🕌 Kota Cahaya',bpm:122,key:60,ins:'lonceng',sc:MAJ,ak:[0,5,7,0,9,5,7,0],mel:['1.35 8.5.','6.68 6.4.','5.57 9.7.','8...5...','6.8A 8.6.','4.68 A.8.','7.79 7.5.','8.......','A.A8 C.A.','B.A8 6.8.','9.B9 7.5.','8.A8 5...','6.8. A.C.','B.A. 8.6.','5.7. 9.7.','8.......']},
 penemu:{n:'⚙️ Bengkel Penemu',bpm:128,key:64,ins:'lonceng',sc:MIN,ak:[0,0,3,10,0,8,10,0],mel:['1.1. 3.5.','4.3. 1...','3.35 7.5.','4.5. 2...','1.15 8.5.','6.86 5.3.','4.47 5.2.','1.......','8.8A 9.8.','7.5. 8...','A.A8 7.5.','7.9. 7.4.','8.5. 3.5.','6.8. A.8.','7.75 4.2.','1.......']},
 main:{n:'🎮 Ayo Bermain',bpm:134,key:62,ins:'petik',sc:MAJ,ak:[0,5,7,0,0,5,7,0],mel:['5.56 8.6.','6.68 6.4.','5.57 9.7.','8.5. 3...','5.58 A.8.','B.A. 8.6.','7.79 7.5.','8.......']}
};
for(const k in LAGU){const L=LAGU[k],z=L.sc.length;L.nada=L.mel.map(s=>s.replace(/ /g,'').padEnd(8,'.').slice(0,8).split('').map(c=>{if(c==='.')return null;const d=parseInt(c,16)-1;return Math.floor(d/z)*12+L.sc[d%z]}))}
const hz=m=>440*2**((m-69)/12);
const INS={petik:[[1,'triangle',1,.5],[2,'sine',.3,.25],[3,'sine',.1,.12]],lonceng:[[1,'sine',.9,.6],[2,'triangle',.18,.35],[4,'sine',.06,.2]],bas:[[1,'triangle',1,.4],[2,'sine',.2,.2]]};
function nada(c,d,ins,f,t,v){for(const [m,ty,vo,de] of INS[ins]){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+de);o.connect(g).connect(d);o.start(t);o.stop(t+de+.03)}}
function tik(c,d,t,v,fr,p){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type='highpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+p);s.connect(f).connect(g).connect(d);s.start(t,Math.random()*.5);s.stop(t+p+.02)}
// rebana: dum (rendah), tak (tepi)
function dum(c,d,t,v){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(78,t+.07);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(g).connect(d);o.start(t);o.stop(t+.28);tik(c,d,t,v*.18,900,.05)}
function tak(c,d,t,v){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(300,t+.04);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(d);o.start(t);o.stop(t+.09);tik(c,d,t,v*.7,3200,.06)}
const POLA=['d','','t','t','d','','t',''],ISIAN=['d','t','t','t','d','t','t','t'];
function ketuk(c,d,L,step,t){const n=L.nada.length,bar=Math.floor(step/8)%n,st=step%8,m=L.nada[bar][st],r=MUS.mode==='rebana';
 if(!r){if(m!=null)nada(c,d,L.ins,hz(L.key+m+(L.key<60?12:0)),t,.15);if(st===0||st===4)nada(c,d,'bas',hz(L.key-24+L.ak[bar%8]+(st?7:0)),t,.15)}
 const p=(bar%4===3?ISIAN:POLA)[st];if(p==='d')dum(c,d,t,r?.4:.3);if(p==='t')tak(c,d,t,r?.12:.08);if(st%2)tik(c,d,t,.02,7000,.05)}
const MUS={mode:'nyala',pelan:false,vol:.5,pil:'auto',mood:'fajar',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('sejarah-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('sejarah-musik',JSON.stringify({mode:MUS.mode,vol:MUS.vol,pil:MUS.pil}))}catch(e){}}
let musReady=false;
function musGo(){if(!musReady)return;const want=MUS.mode==='mati'?null:(MUS.pil==='auto'?MUS.mood:MUS.pil);if(want===MUS.cur)return;const c=ac();
 if(MUS.bus){const b=MUS.bus;b.gain.cancelScheduledValues(0);b.gain.setTargetAtTime(0,c.currentTime,.05);setTimeout(()=>b.disconnect(),400)}
 MUS.bus=null;MUS.cur=want;if(!want)return;const g=c.createGain();g.gain.value=MUS.vol*.5;g.connect(c.destination);MUS.bus=g;MUS.step=0;MUS.t=c.currentTime+.12}
function mood(m){MUS.mood=m;musGo()}
setInterval(()=>{if(!MUS.bus||!actx||actx.state!=='running'||document.hidden)return;const L=LAGU[MUS.cur],bic=window.speechSynthesis&&speechSynthesis.speaking;
 MUS.bus.gain.setTargetAtTime(MUS.vol*(bic?.05:MUS.pelan?.16:.5),actx.currentTime,.15);
 if(MUS.t<actx.currentTime)MUS.t=actx.currentTime+.05;while(MUS.t<actx.currentTime+.4){ketuk(actx,MUS.bus,L,MUS.step++,MUS.t);MUS.t+=30/L.bpm}},120);
document.addEventListener('visibilitychange',()=>{if(!actx)return;document.hidden?actx.suspend():actx.resume()});
addEventListener('pointerdown',()=>{if(!musReady){musReady=true;musGo()}else if(actx&&actx.state!=='running')actx.resume()});
function bip(f,t0,d,ty='sine',v=.15,f2){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.04)}
function sfx(k){try{const c=ac(),d=c.destination,t=c.currentTime;({tap:()=>tak(c,d,t,.07),halaman:()=>{tik(c,d,t,.1,1400,.16);tik(c,d,t+.08,.06,2400,.12)},ok:()=>{bip(587,0,.16);bip(880,.09,.26)},no:()=>bip(240,0,.26,'triangle',.11,170),dug:()=>{dum(c,d,t,.7);dum(c,d,t+.17,.4)},gali:()=>{tik(c,d,t,.2,500,.12);dum(c,d,t,.2)},air:()=>bip(500,0,.2,'sine',.1,900),bintang:()=>bip(1175,0,.35,'sine',.1),nyala:()=>[523,784,1047].forEach((f,i)=>bip(f,i*.1,.5,'sine',.12)),menang:()=>{[523,659,784,1047,1319].forEach((f,i)=>bip(f,i*.12,.4,'triangle',.13));dum(c,d,t,.4);dum(c,d,t+.48,.4)}})[k]()}catch(e){}}
// bacakan dengan suara Indonesia bawaan perangkat, singkatan dibaca lengkap
const lafal=s=>s.replace(/\bsaw\./g,'sallallahu alaihi wasallam').replace(/(Khadijah|Asma|Hafsah|Fatimah|Ruqayyah|Kultsum)( bin[^ ]* [^ ]+)? r\.a\./g,'$1$2 radiyallahu anha').replace(/\br\.a\./g,'radiyallahu anhu').replace(/\ba\.s\./g,'alaihis salam').replace(/\bSwt\./g,'subhanahu wa ta’ala').replace(/[“”]/g,'').replace(/ – /g,' sampai ');
function baca(teks,selesai){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(lafal(teks));u.lang='id-ID';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith('id'));if(v)u.voice=v;if(selesai)u.onend=selesai;speechSynthesis.speak(u)}
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
