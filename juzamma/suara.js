// Suara: rekaman qari per ayat, rekaman suara anak, dan nada kecil. Tidak ada musik latar.
const SUARA_CACHE='juzamma-suara-v1',A=new Audio();A.preload='auto';
const kunci=(s,a)=>String(s).padStart(3,'0')+String(a).padStart(3,'0'),berkas=(s,a)=>`audio/${kunci(s,a)}.mp3`;
const lama=(s,a)=>LAMA[s][a-1];
const HENING='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let putar=0,akhiri=null;const simpanan=new Map();
// iPad hanya mengizinkan suara setelah disentuh, jadi pemutar dibuka pada sentuhan pertama
addEventListener('click',function buka(){removeEventListener('click',buka,true);if(!A.src){A.src=HENING;A.play().catch(()=>{})}},true);
async function ambil(s,a){const k=kunci(s,a);if(simpanan.has(k))return simpanan.get(k);
  const p=fetch(berkas(s,a)).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>URL.createObjectURL(b.type?b:new Blob([b],{type:'audio/mpeg'})));
  simpanan.set(k,p);p.catch(()=>simpanan.delete(k));
  if(simpanan.size>60){const [k0,p0]=simpanan.entries().next().value;simpanan.delete(k0);p0.then(u=>URL.revokeObjectURL(u)).catch(()=>{})}
  return p}
const siapkan=(s,d,e)=>{for(let a=d;a<=e;a++)ambil(s,a).catch(()=>{})};
function diam(){putar++;A.pause();const f=akhiri;akhiri=null;if(f)f(false)}
// hasil: true bila selesai sampai akhir, false bila dihentikan, 'gagal' bila tidak bisa dimuat
async function bunyi(url,cepat=1){diam();const t=putar;return new Promise(ok=>{akhiri=ok;
  A.onended=()=>{if(t===putar){akhiri=null;ok(true)}};A.onerror=()=>{if(t===putar){akhiri=null;ok('gagal')}};
  A.src=url;A.playbackRate=A.defaultPlaybackRate=cepat;A.preservesPitch=true;
  A.play().catch(e=>{if(t===putar&&e.name!=='AbortError'){akhiri=null;ok('gagal')}})})}
async function baca(s,a,cepat=S.cepat){diam();const t=putar;let u;try{u=await ambil(s,a)}catch(e){toast('Suara belum bisa dimuat. Periksa internet, lalu coba lagi.');return 'gagal'}
  if(t!==putar)return false;return bunyi(u,cepat)}
const basmalah=()=>baca(1,1);

// rekaman suara anak: hanya di memori perangkat, hilang saat halaman ditutup
let mik=null,rekam=null;
async function mulaiRekam(){if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('tak ada');
  mik=await navigator.mediaDevices.getUserMedia({audio:true});const p=[];rekam=new MediaRecorder(mik);rekam.ondataavailable=e=>p.push(e.data);rekam.potongan=p;rekam.start()}
function selesaiRekam(){return new Promise(ok=>{const r=rekam;rekam=null;if(!r){ok(null);return}
  r.onstop=()=>{if(mik)mik.getTracks().forEach(t=>t.stop());mik=null;ok(r.potongan.length?URL.createObjectURL(new Blob(r.potongan,{type:r.mimeType})):null)};try{r.stop()}catch(e){r.onstop()}})}

// nada kecil
let ctx=null;
function nada(jenis){if(!S.nada)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume();
  const N={ketuk:[[660,0,.06,.05]],benar:[[659,0,.16,.12],[988,.09,.3,.12]],salah:[[294,0,.22,.09]],giliran:[[784,0,.2,.1]],mekar:[[523,0,.4,.1],[659,.12,.4,.1],[784,.24,.4,.1],[1047,.36,.8,.12]]}[jenis];
  for(const [f,t,d,v] of N){const o=ctx.createOscillator(),g=ctx.createGain(),m=ctx.currentTime+t;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,m);g.gain.linearRampToValueAtTime(v,m+.01);g.gain.exponentialRampToValueAtTime(.0005,m+d);o.connect(g).connect(ctx.destination);o.start(m);o.stop(m+d+.02)}}catch(e){}}
