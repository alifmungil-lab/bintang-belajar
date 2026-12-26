// Rekaman bacaan, musik ciptaan sendiri (Web Audio), dan efek suara.
let actx=null,NB=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const MUS={on:true,vol:.45,sfx:true,lagu:'taman',cur:null,bus:null,step:0,t:0};
try{Object.assign(MUS,JSON.parse(localStorage.getItem('asmaul-musik')||'{}'))}catch(e){}
function musSave(){try{localStorage.setItem('asmaul-musik',JSON.stringify({on:MUS.on,vol:MUS.vol,sfx:MUS.sfx}))}catch(e){}}

/* bacaan */
const BUF={};let kini=null,baca=0;
const muat=n=>BUF[n]=BUF[n]||fetch('suara/'+String(n).padStart(2,'0')+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,x)=>ac().decodeAudioData(b,y,x))).catch(e=>{delete BUF[n];throw e});
function hentiBaca(){baca++;if(kini){try{kini.stop()}catch(e){}kini=null}}
async function putar(n){hentiBaca();const id=baca,c=ac();if(window.speechSynthesis)speechSynthesis.cancel();
  try{const b=await muat(n);if(id!==baca)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=1.15;s.connect(g).connect(c.destination);kini=s;s.onended=()=>{if(kini===s)kini=null};s.start()}
  catch(e){if(id===baca)toast('Suaranya belum bisa diputar. Coba lagi, ya.')}}
function bacakan(t){if(!window.speechSynthesis)return;hentiBaca();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.92;const v=speechSynthesis.getVoices().find(v=>/^id/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}

/* musik: petikan lembut dan rebana. mel = nada (semiton) per ketukan 1/8, '.' = diam */
const LAGU={
 taman:{bpm:92,key:62,ak:[0,0,5,0,-2,-2,0,0],mel:['0 . 3 5 7 . 5 .','7 . 8 7 5 . 3 .','5 . 8 . 12 . 8 7','7 . 5 3 5 . . .','10 . 8 7 5 . 7 .','5 . 3 2 3 . 5 .','7 . 5 . 3 2 0 .','0 . . 7 . . 0 .']},
 main:{bpm:112,key:60,ak:[0,5,7,0,9,5,7,0],mel:['4 . 7 7 9 . 7 .','9 . 12 . 9 7 5 .','7 . 11 . 14 . 11 .','12 . 7 . 4 . . .','12 . 16 . 12 . 9 .','9 . 12 9 5 . 9 .','7 9 11 . 14 . 11 .','12 . 12 . . . 7 .']},
 malam:{bpm:80,key:57,ak:[0,-4,-2,0,5,0,-2,0],mel:['12 . . 10 7 . . .','8 . 7 . 3 . . .','5 . . 7 10 . 8 .','7 . . . 3 . 5 .','8 . . 12 8 . 5 .','7 . 5 . 3 . 0 .','2 . 5 . 10 . 7 .','0 . . . . . . .']}};
for(const k in LAGU)LAGU[k].m=LAGU[k].mel.map(b=>b.split(' ').map(x=>x==='.'?null:+x));
const hz=m=>440*2**((m-69)/12);
function petik(c,d,f,t,v,p){[[1,'triangle',1],[2,'sine',.3],[3,'sine',.08]].forEach(([m,ty,g0])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*g0,t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+p/m**.5);o.connect(g).connect(d);o.start(t);o.stop(t+p+.05)})}
function rebana(c,d,t,tek){if(tek){if(!NB){NB=c.createBuffer(1,c.sampleRate*.3,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
   const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=NB;f.type='bandpass';f.frequency.value=2300;g.gain.setValueAtTime(.11,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);s.connect(f).connect(g).connect(d);s.start(t);s.stop(t+.09)}
  else{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(82,t+.14);g.gain.setValueAtTime(.26,t);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g).connect(d);o.start(t);o.stop(t+.26)}}
let siap=false;
function musGo(){if(!siap)return;const w=MUS.on?MUS.lagu:null;if(w===MUS.cur)return;const c=ac();
  if(MUS.bus){const b=MUS.bus;b.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>b.disconnect(),500)}
  MUS.bus=null;MUS.cur=w;if(!w)return;const g=c.createGain();g.gain.value=0;g.connect(c.destination);MUS.bus=g;MUS.step=0;MUS.t=c.currentTime+.15}
function lagu(k){MUS.lagu=k;musGo()}
setInterval(()=>{if(!MUS.bus||!actx||actx.state!=='running'||document.hidden)return;const L=LAGU[MUS.cur],diam=kini||(window.speechSynthesis&&speechSynthesis.speaking);
  MUS.bus.gain.setTargetAtTime(diam?0:MUS.vol*.6,actx.currentTime,diam?.04:.4); // musik berhenti saat nama Allah dibaca
  if(MUS.t<actx.currentTime)MUS.t=actx.currentTime+.05;
  while(MUS.t<actx.currentTime+.4){const c=actx,b=Math.floor(MUS.step/8)%8,s=MUS.step%8,m=L.m[b][s],r=L.key+L.ak[b];
    if(m!=null)petik(c,MUS.bus,hz(L.key+12+m),MUS.t,.2,.9);
    if(s===0||s===4)petik(c,MUS.bus,hz(r-12+(s?7:0)),MUS.t,.16,.7);
    if([0,3,6].includes(s))rebana(c,MUS.bus,MUS.t);if([2,4,7].includes(s))rebana(c,MUS.bus,MUS.t,1);
    MUS.step++;MUS.t+=30/L.bpm}},120);
document.addEventListener('visibilitychange',()=>{if(actx)document.hidden?actx.suspend():actx.resume()});
addEventListener('pointerdown',()=>{if(!siap){siap=true;ac();musGo()}else if(actx&&actx.state!=='running')actx.resume()});
function nada(f,t0,p,v=.14){const c=ac(),t=c.currentTime+t0;petik(c,c.destination,f,t,v,p)}
function efek(k){if(!MUS.sfx)return;try{({tap:()=>nada(520,0,.12,.07),ok:()=>{nada(660,0,.3);nada(990,.09,.45)},no:()=>nada(210,0,.35,.13),nyala:()=>[523,784,1047,1568].forEach((f,i)=>nada(f,i*.07,.6,.1)),menang:()=>[523,659,784,1047,784,1047].forEach((f,i)=>nada(f,i*.12,.6,.13))})[k]()}catch(e){}}
