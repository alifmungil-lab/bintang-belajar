// Suara bacaan. Urutan pilihan: rekaman Ayah/Ibu, rekaman qari di folder audio/, lalu suara perangkat (hanya bila dinyalakan, tidak pernah untuk ayat).
let actx=null;
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
function bip(f,t0,d,v=.13){const c=ac(),t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.04)}
function sfx(k){try{({tap:()=>bip(520,0,.07,.07),ok:()=>{bip(660,0,.16);bip(990,.1,.3)},no:()=>bip(240,0,.25,.1),butir:()=>bip(880,0,.09,.08),nyala:()=>[523,659,784,1047].forEach((f,i)=>bip(f,i*.13,.5,.12))})[k]()}catch(e){}}

// rekaman disimpan di perangkat ini saja (IndexedDB)
const REK=new Set();
const bukaDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('sholat-suara',1);r.onupgradeneeded=()=>r.result.createObjectStore('rek');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const dbp=bukaDB().catch(()=>null);
async function db(mode,f){const d=await dbp;if(!d)throw new Error('penyimpanan tidak tersedia');return new Promise((ok,no)=>{const t=d.transaction('rek',mode),r=f(t.objectStore('rek'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}
const muatRek=db('readonly',s=>s.getAllKeys()).then(k=>k.forEach(x=>REK.add(x))).catch(()=>{});
async function simpanRek(k,blob){const isi={t:blob.type,b:await blob.arrayBuffer()};await db('readwrite',s=>s.put(isi,k));REK.add(k)}
async function hapusRek(k){await db('readwrite',s=>s.delete(k));REK.delete(k)}

const AUD=new Audio();let selesai=null,NO=0;
function stopSuara(){NO++;AUD.pause();if('speechSynthesis' in window)speechSynthesis.cancel();if(selesai){const f=selesai;selesai=null;f(false)}}
function mainkan(url,lambat){return new Promise(ok=>{selesai=ok;AUD.src=url;AUD.playbackRate=lambat?.8:1;AUD.onended=()=>{selesai=null;ok(true)};AUD.onerror=()=>{selesai=null;ok(false)};AUD.play().catch(()=>{selesai=null;ok(false)})})}
const suaraArab=()=>('speechSynthesis' in window)&&speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'));
function ucap(teks,lambat){return new Promise(ok=>{const v=suaraArab();if(!v)return ok(false);selesai=ok;const u=new SpeechSynthesisUtterance(teks);u.lang=v.lang;u.voice=v;u.rate=lambat?.55:.75;u.onend=()=>{selesai=null;ok(true)};u.onerror=()=>{selesai=null;ok(false)};speechSynthesis.speak(u)})}
// diambil utuh dulu supaya di iPad tetap bisa diputar tanpa internet
const QC={};
const muatQari=f=>QC[f]??=fetch('audio/'+f).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete QC[f];return null});
// iPad hanya mengizinkan suara setelah sentuhan pertama
addEventListener('pointerdown',()=>{if(!AUD.src){AUD.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';AUD.play().catch(()=>{})}},{once:true});
// sumber suara satu potongan: 'rek' | 'qari' | 'mesin' | null. Rekaman qari tanpa “sayyidina”, jadi tidak dipakai saat pilihan itu menyala.
function sumberSuara(id,i){if(REK.has(id+'-'+i))return 'rek';if(QARI[id]&&QARI[id].p[i]&&!(S.sayyid&&BACAAN[id].p[i][0].includes('{s}')))return 'qari';if(S.mesin&&!BACAAN[id].q&&suaraArab())return 'mesin';return null}
const adaSuara=(id,a=0,z=BACAAN[id].p.length-1)=>{for(let i=a;i<=z;i++)if(!sumberSuara(id,i))return false;return true};
async function putar(id,i){const s=sumberSuara(id,i);if(!s)return false;
 if(s==='rek'){const r=await db('readonly',st=>st.get(id+'-'+i)).catch(()=>null);if(!r)return false;const u=URL.createObjectURL(new Blob([r.b],{type:r.t}));const ok=await mainkan(u,S.lambat);URL.revokeObjectURL(u);return ok}
 if(s==='qari'){const u=await muatQari(QARI[id].p[i]);return u?mainkan(u,S.lambat):false}
 return ucap(isi(id)[i][0],S.lambat)}
// putar beberapa potongan berurutan; tiap(i) dipanggil saat potongan mulai
async function putarSemua(id,dari,sampai,kali,tiap){stopSuara();const n=NO;for(let u=0;u<kali;u++)for(let i=dari;i<=sampai;i++){if(n!==NO)return;tiap(i);const ok=await putar(id,i);if(n!==NO)return;if(!ok){tiap(-1);return}await new Promise(r=>setTimeout(r,250))}if(n===NO)tiap(-1)}

// merekam lewat mikrofon
let MR=null;
async function mulaiRekam(){const st=await navigator.mediaDevices.getUserMedia({audio:true});const jenis=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
 const m=new MediaRecorder(st,jenis?{mimeType:jenis}:undefined),pt=[];m.ondataavailable=e=>e.data.size&&pt.push(e.data);
 const jadi=new Promise(ok=>m.onstop=()=>{st.getTracks().forEach(t=>t.stop());ok(new Blob(pt,{type:m.mimeType}))});m.start();MR={m,jadi};return MR}
async function berhentiRekam(){if(!MR)return null;const r=MR;MR=null;if(r.m.state!=='inactive')r.m.stop();return r.jadi}
