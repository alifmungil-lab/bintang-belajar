// Simpanan, alat bantu tampilan, dan pencatat kemajuan.
const KUNCI='layang-mengaji-v1',app=document.getElementById('app'),head=document.getElementById('head'),modal=document.getElementById('modal');
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const AWAL={mulai:null,bintang:{},layang:[],pakai:0,recehan:0,sulit:{},misi:null,rekor:{},nada:true,hari:[]};
let S;try{S=Object.assign({},AWAL,JSON.parse(localStorage.getItem(KUNCI)||'{}'))}catch(e){S={...AWAL}}
const catat=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}};
const acak=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const satu=l=>l[Math.random()*l.length|0],unik=l=>[...new Set(l)];
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
let tT;function toast(t){const e=$('#toast');e.textContent=t;e.className='tampak';clearTimeout(tT);tT=setTimeout(()=>e.className='',3200)}

// --- teks Arab ---
const ar=(t,c='')=>`<span class="ar ${c}" lang="ar" dir="rtl">${t}</span>`;
const HRF=/[\u0621-\u063a\u0641-\u064a]/,TNYA=/[\u064b-\u0657\u0670\u06d6-\u06ed\u08d6\u0640]/;
function nyambung(t,i){let a=i-1;while(a>=0&&TNYA.test(t[a]))a--;return a>=0&&HRF.test(t[a])&&!/[اأإآدذرزوؤءة]/.test(t[a])&&HRF.test(t[i]||'')&&t[i]!=='ء'}
// Mewarnai bagian teks tanpa memutus sambungan huruf (disisipi penyambung nirlebar)
function warna(t,sp){let h='',p=0;sp=[...sp].sort((a,b)=>a[0]-b[0]);
  const potong=(a,b)=>(nyambung(t,a)?'\u200d':'')+t.slice(a,b)+(nyambung(t,b)?'\u200d':'');
  for(let [a,b] of sp){a=Math.max(a,p);
    if(/^[\u064b-\u0657\u0670\u0651]*[اأإآ]/.test(t.slice(b))&&/ل[\u064b-\u0657\u0670\u0651]*$/.test(t.slice(a,b))){while(b<t.length&&!HRF.test(t[b]))b++;b++;while(b<t.length&&TNYA.test(t[b]))b++}
    if(b<=a)continue;if(a>p)h+=potong(p,a);h+=`<b class="w">${potong(a,b)}</b>`;p=b}
  if(p<t.length)h+=potong(p,t.length);return h}
const span=(r,hk)=>r.filter(q=>hk.includes(q[0])).map(q=>[q[1],q[2]]);
// --- kemajuan ---
function misi(){const h=hariIni();if(!S.misi||S.misi.h!==h){const n=[...h].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7),p=[0];let i=n;while(p.length<3){i=(i*1103515245+12345)>>>0;const x=1+(i>>>8)%(MISI.length-1);if(!p.includes(x))p.push(x)}S.misi={h,p,n:{},ambil:false};if(!S.hari.includes(h))S.hari.push(h);catat()}return S.misi}
function hitung(k,n){const m=misi();m.n[k]=(m.n[k]||0)+n;const beres=m.p.every(i=>(m.n[MISI[i][0]]||0)>=MISI[i][2]);if(beres&&!m.ambil){m.ambil=true;catat();setTimeout(()=>hadiah(1,'Misi hari ini selesai'),900)}else catat()}
const totalB=()=>Object.values(S.bintang).reduce((a,b)=>a+b,0);
const bT=t=>PEL.filter(p=>p.t===t).reduce((a,p)=>a+(S.bintang[p.id]||0),0),mT=t=>PEL.filter(p=>p.t===t).length*3;
function tambahBintang(id,n){const b=S.bintang[id]||0;let baru=Math.max(0,n-b);if(baru)S.bintang[id]=n;S.recehan+=baru;const k=Math.floor(S.recehan/3);S.recehan%=3;catat();return k}
function sulit(k,salah){if(!k)return;const v=(S.sulit[k]||0)+(salah?2:-1);if(v>0)S.sulit[k]=Math.min(v,9);else delete S.sulit[k];catat()}
function hadiah(n,judul){const dpt=[];for(let i=0;i<n;i++){const sisa=[...Array(36).keys()].filter(x=>!S.layang.includes(x));if(!sisa.length)break;const x=satu(sisa);S.layang.push(x);dpt.push(x)}
  catat();if(!dpt.length)return;nada('layang');buka(`<h2>${judul}</h2><p>Layang-layang baru untukmu.</p><div class="dapat">${dpt.map(x=>`<figure>${layang(x)}<figcaption>${namaLayang(x)}</figcaption></figure>`).join('')}</div><div class="baris"><button class="btn utama" data-pakai="${dpt[0]}">Terbangkan</button><button class="btn" data-tutup>Simpan</button></div>`)}
function buka(h){modal.innerHTML=`<div class="kotak" role="dialog" aria-modal="true">${h}</div>`;modal.hidden=false;const b=$('button',modal);if(b)b.focus({preventScroll:true})}
function tutup(){modal.hidden=true;modal.innerHTML=''}
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.dataset.kunci||e.target.closest('[data-tutup]')){diam();tutup()}const p=e.target.closest('[data-pakai]');if(p){S.pakai=+p.dataset.pakai;catat();tutup();toast(namaLayang(S.pakai)+' terbang di halaman depan');if(!location.hash.slice(1))beranda()}});
// --- halaman ---
function kepala(j,kembali='#'){head.innerHTML=j==null?`<span class="merek">Layang Mengaji</span><span class="celah"></span><a class="pil" href="#koleksi">${ik('bintang')}<b>${totalB()}</b></a><a class="pil" href="#ortu">${ik('ortu')}<span>Orang tua</span></a>`:`<a class="pil" href="${kembali}" aria-label="Kembali">${ik('kiri')}</a><h1>${j}</h1><span class="celah"></span><a class="pil" href="#" aria-label="Halaman depan">${ik('rumah')}</a>`}
function layar(h,c=''){app.className=c;app.innerHTML=h;scrollTo(0,0)}
// tombol dengan data-s memutar suara
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const l=b.dataset.s.split(',');$$('.main').forEach(x=>x.classList.remove('main'));b.classList.add('main');
  const u=b.dataset.eja&&$$(b.dataset.eja);bunyi(l,i=>{if(u)u.forEach((x,q)=>x.classList.toggle('nyala',q===i));if(i<0)b.classList.remove('main')}).then(()=>b.classList.remove('main'))});
