// Pemutar rekaman (huruf, kata, ayat), rekam suara anak, dan nada kecil. Tidak ada musik latar.
const A=new Audio();A.preload='auto';
const HENING='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let giliran=0,akhiri=null;const simpan=new Map();
// iPad hanya mengizinkan suara setelah layar disentuh, jadi pemutar dibuka pada sentuhan pertama
addEventListener('click',()=>{if(!A.src){A.src=HENING;A.play().catch(()=>{})}},{capture:true,once:true});
// Diambil sebagai blob karena Safari tidak bisa memutar potongan berkas dari simpanan tanpa internet
function ambil(k){if(simpan.has(k))return simpan.get(k);const p=fetch(`audio/${k}.mp3`).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'})));simpan.set(k,p);p.catch(()=>simpan.delete(k));return p}
const siapkan=l=>l.forEach(k=>ambil(k).catch(()=>{}));
function diam(){giliran++;A.pause();const f=akhiri;akhiri=null;if(f)f(false)}
function putarUrl(u,t){return new Promise(ok=>{akhiri=ok;const s=v=>{if(t===giliran){akhiri=null;ok(v)}};A.onended=()=>s(true);A.onerror=()=>s('gagal');A.src=u;A.play().catch(e=>{if(e.name!=='AbortError')s('gagal')})})}
// hasil: true bila selesai, false bila dihentikan, 'gagal' bila tidak bisa dimuat
async function bunyi(l,tiap){diam();const t=giliran;l=[].concat(l);if(l.length)hitung('dengar',1);siapkan(l);
  for(let i=0;i<l.length;i++){let u;try{u=await ambil(l[i])}catch(e){if(t===giliran)toast('Suara belum bisa dimuat. Periksa internet, lalu coba lagi.');return 'gagal'}
    if(t!==giliran)return false;if(tiap)tiap(i);const r=await putarUrl(u,t);if(r!==true)return r}
  if(tiap)tiap(-1);return true}
async function bunyiUrl(u){diam();return putarUrl(u,giliran)}
const sHuruf=(i,v=0)=>'h'+String(i*3+v).padStart(2,'0'),sAyat=k=>'a'+k.split(':').map(x=>x.padStart(3,'0')).join('');

let mik=null,rekam=null;
async function mulaiRekam(){if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('tidak ada');mik=await navigator.mediaDevices.getUserMedia({audio:true});const p=[];rekam=new MediaRecorder(mik);rekam.ondataavailable=e=>p.push(e.data);rekam.isi=p;rekam.start()}
function selesaiRekam(){return new Promise(ok=>{const r=rekam;rekam=null;if(!r)return ok(null);r.onstop=()=>{if(mik)mik.getTracks().forEach(t=>t.stop());mik=null;ok(r.isi.length?URL.createObjectURL(new Blob(r.isi,{type:r.mimeType})):null)};try{r.stop()}catch(e){r.onstop()}})}

let ctx=null;
function nada(j){if(!S.nada)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume();
  for(const [f,t,d,v] of {benar:[[659,0,.16,.1],[988,.09,.3,.1]],salah:[[262,0,.2,.08]],layang:[[523,0,.4,.09],[659,.12,.4,.09],[784,.24,.4,.09],[1047,.36,.8,.1]]}[j]){const o=ctx.createOscillator(),g=ctx.createGain(),m=ctx.currentTime+t;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,m);g.gain.linearRampToValueAtTime(v,m+.01);g.gain.exponentialRampToValueAtTime(.0005,m+d);o.connect(g).connect(ctx.destination);o.start(m);o.stop(m+d+.02)}}catch(e){}}
