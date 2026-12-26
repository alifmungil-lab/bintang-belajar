/* Bunyi: rebana dan denting buatan aplikasi (WebAudio), serta rekaman keluarga (MediaRecorder + IndexedDB). */
const Bunyi=(()=>{let A,utama,derau,jam,ketuk=0,waktu=0,main=0;
 function siap(){if(!A){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;A=new K();utama=A.createGain();utama.gain.value=.5;utama.connect(A.destination);
  derau=A.createBuffer(1,A.sampleRate*.3,A.sampleRate);const d=derau.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(A.state!='running')A.resume().catch(()=>{});return A}
 function nada(f,t,d,v=.3,tipe='sine',f2){const o=A.createOscillator(),g=A.createGain();o.type=tipe;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(utama);o.start(t);o.stop(t+d+.05)}
 function desis(t,d,v,f,q=1){const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=derau;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(utama);s.start(t);s.stop(t+d)}
 const DUM=t=>{nada(130,t,.32,.5,'sine',68);desis(t,.04,.2,500)},TAK=(t,v=.3)=>{desis(t,.07,v,1900,2);nada(330,t,.07,v*.4,'triangle',240)},CRING=(t,v=.1)=>desis(t,.11,v,7500,3);
 /* pola rebana, 16 ketuk: D dum, T tak, t tak pelan, c kecrek */
 const POLA=['D.tTD.T.D.tTD.TT','D..TD.t.D.DTt.T.','D.T.tTD.D.T.tTTT','DtT.DtT.D.DtT.tT'];
 function putar(){if(!A||A.state!='running')return;while(waktu<A.currentTime+.25){const i=ketuk%16,k=POLA[(ketuk>>6)%4][i];if(k=='D')DUM(waktu);if(k=='T')TAK(waktu);if(k=='t')TAK(waktu,.13);if(i%2==0)CRING(waktu,i%4==2?.12:.05);waktu+=.142;ketuk++}}
 return{siap,
  rebana(on){main=on;clearInterval(jam);if(on&&siap()){waktu=A.currentTime+.1;ketuk=0;jam=setInterval(()=>{if(A.state=='running'&&waktu<A.currentTime)waktu=A.currentTime+.05;putar()},70)}},
  jeda(j){if(j)clearInterval(jam);else if(main)this.rebana(1)},
  efek(n){if(!siap())return;const t=A.currentTime+.01;
   if(n=='ya')[784,1047].forEach((f,i)=>nada(f,t+i*.08,.4,.16,'triangle'));
   if(n=='tidak')nada(230,t,.22,.16,'triangle',170);
   if(n=='ketuk')nada(620,t,.09,.1,'triangle');
   if(n=='lampu')[523,659,784].forEach((f,i)=>nada(f,t+i*.09,.6,.15,'triangle'));
   if(n=='menang'){[523,659,784,1047,1319].forEach((f,i)=>nada(f,t+i*.11,.8,.16,'triangle'));for(let i=0;i<6;i++){(i%2?TAK:DUM)(t+.6+i*.14);CRING(t+.6+i*.14,.12)}}}}})();

const Rekam=(()=>{let db;const isi=new Set();let au=new Audio(),url;
 const buka=()=>db||(db=new Promise((ok,no)=>{const q=indexedDB.open('lentera-suara',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}));
 const kerja=async(m,f)=>{const d=await buka();return new Promise((ok,no)=>{const t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
 return{ada:k=>isi.has(k),
  async muat(){try{(await kerja('readonly',s=>s.getAllKeys())).forEach(k=>isi.add(k))}catch(e){}},
  /* disimpan sebagai data mentah karena sebagian Safari gagal menyimpan Blob */
  async simpan(k,b){const a=await b.arrayBuffer();await kerja('readwrite',s=>s.put({a,t:b.type},k));isi.add(k);navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})},
  async hapus(k){await kerja('readwrite',s=>s.delete(k));isi.delete(k)},
  async putar(k,selesai){this.henti();const d=await kerja('readonly',s=>s.get(k));if(!d)return;url=URL.createObjectURL(new Blob([d.a],{type:d.t}));au.src=url;au.onended=()=>selesai&&selesai();await au.play()},
  henti(){au.pause();au.onended=null;if(url){URL.revokeObjectURL(url);url=null}},
  async mulai(){if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('tidak-didukung');
   const st=await navigator.mediaDevices.getUserMedia({audio:true});const tipe=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
   const m=new MediaRecorder(st,tipe?{mimeType:tipe}:{}),b=[];m.ondataavailable=e=>e.data.size&&b.push(e.data);
   const hasil=new Promise(ok=>m.onstop=()=>{st.getTracks().forEach(t=>t.stop());ok(new Blob(b,{type:(m.mimeType||tipe||'audio/mp4').split(';')[0]}))});m.start();
   return{hasil,stop(){if(m.state!='inactive')m.stop()}}}}})();
