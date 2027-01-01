// Lab Warna: mencampur cat seperti cat sungguhan (bukan cahaya), jadi kuning + biru = hijau.
const SUDUT={'000':[255,255,255],'100':[229,50,45],'010':[255,210,31],'001':[31,95,208],'110':[245,132,31],'011':[47,162,74],'101':[123,63,168],'111':[107,66,38]};
function campur(r){const n={M:0,K:0,B:0,P:0,H:0};for(const c of r)n[c]++;const t=r.length;if(!t)return '#eef1f4';const mx=Math.max(n.M,n.K,n.B);let w;
  if(!mx)w=n.P?[255,255,255]:[35,33,43];else{const a=[n.M/mx,n.K/mx,n.B/mx];w=[0,0,0];for(const k in SUDUT){const f=[0,1,2].reduce((p,i)=>p*(k[i]==='1'?a[i]:1-a[i]),1);SUDUT[k].forEach((v,i)=>w[i]+=v*f)}}
  const lr=(x,y,q)=>x.map((v,i)=>v+(y[i]-v)*q);if(mx&&n.P)w=lr(w,[255,255,255],(n.P/(t-n.H))**.85);if(n.H&&n.H<t)w=lr(w,[35,33,43],mx?(n.H/t)**.95:(n.H/t));
  return '#'+w.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const beda=(a,b)=>{a=rgb(a);b=rgb(b);return Math.hypot(...a.map((v,i)=>v-b[i]))};
const porsi=(r,c)=>[...r].filter(x=>x===c).length/r.length;
const samaR=(a,b)=>a&&b&&Object.keys(CAT).every(c=>Math.abs(porsi(a,c)-porsi(b,c))<.001);
const namaW=r=>WARNA.find(w=>samaR(w[0],r));
const ABU='#dfe4ea';
const gbrLks=(i,c)=>{const L=LKS[i];return svg('0 0 400 320',rc(0,0,400,320,L[1])+L[2](c))};
KARTU.warna=(i,b)=>gbrLks(i,b?LV_W[i][1].map(campur):[ABU,ABU,ABU]);
const mangkuk=(w,n)=>svg('0 0 200 130',el(100,122,70,7,'#1d2638','opacity=".15"')+pa('M16 40h168q-4 80-62 82H78Q20 120 16 40z','#fff')+pa('M16 40h168q-4 80-62 82H78Q20 120 16 40z','none','stroke="#c9d1da" stroke-width="4"')+el(100,40,84,20,'#e3e8ee')+(n?el(100,43,54+n*4,10+n*.9,w)+pa(`M${70-n*2} 42q30 9 60 0`,'none','stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"'):''));
const tube=c=>{const [n,w]=CAT[c],g=c==='P'?'#eef1f4':w;return `<button class="tb" data-a="tuang" data-v="${c}">${svg('0 0 60 84',rc(19,2,22,14,'#25324a',3)+pa('M14 18h32l6 50H8z','#fff')+pa('M14 18h32l6 50H8z','none','stroke="#c9d1da" stroke-width="3"')+pa('M12 34h36l3 26H9z',g)+rc(5,68,50,11,'#c9d1da',3))}<b>${n}</b></button>`};
let W={};
function wAlat(){const m=W.m,w=campur(m);$('#mk').innerHTML=mangkuk(w,m.length);$('#mk').classList.remove('cmp');void $('#mk').offsetWidth;$('#mk').classList.add('cmp');
  $('#tt').innerHTML=[...m].map((c,i)=>`<button class="tts" style="background:${CAT[c][1]}" data-a="ambil" data-v="${i}" aria-label="Ambil kembali ${CAT[c][0]}"></button>`).join('')+Array(W.max-m.length).fill('<i class="tts"></i>').join('');
  for(const a of ['cocok','kosong'])$(`[data-a=${a}]`).disabled=!m.length}
AKSI.tuang=c=>{if(W.kunci)return;if(W.m.length>=W.max){sfx('no');return pesan('Mangkuknya penuh. Ketuk satu tetes untuk mengambilnya kembali.')}W.m+=c;bip(300+W.m.length*70,0,.16,'sine',.16,170);pesan('');wAlat()};
AKSI.ambil=i=>{if(W.kunci)return;W.m=W.m.slice(0,+i)+W.m.slice(+i+1);sfx('angkat');wAlat()};
AKSI.kosong=()=>{if(W.kunci)return;W.m='';sfx('angkat');pesan('');wAlat()};
const ALAT_W=(c,t)=>`<div class="mkw"><div id="mk"></div><div id="tt" class="ttr"></div></div><div class="tbs">${[...c].map(tube).join('')}</div>${PSN}<div class="lari"><button class="btn w s" data-a="kosong">Kosongkan</button>${t}</div>`;
MAIN.warna=i=>{const [cat,r]=LV_W[i];W={i,cat,r,k:0,m:'',max:6,salah:0,coba:0};
  layar(LKS[i][0],()=>keRuang('warna'),papan('<div class="wb" id="gb"></div>',`<div id="bb"></div>${tanya('')}<div class="cari"><span id="cr"></span><b>Warna yang dicari</b></div>${ALAT_W(cat,'<button class="btn y s" data-a="bantuW">💡 Bantuan</button><button class="btn g" data-a="cocok">Cocokkan</button>')}`),'warna');wSoal()};
function wSoal(){const {i,k,r}=W;W.m='';W.coba=0;W.kunci=false;$('#bb').innerHTML=babak(k,3);setTanya(k===0?'Gambar ini kehilangan warnanya. Campur cat sampai sama dengan <b>warna yang dicari</b>.':k===1?'Bagus! Sekarang bagian kedua.':'Satu bagian lagi!');
  $('#cr').style.background=campur(r[k]);$('#gb').innerHTML=gbrLks(i,r.map((x,q)=>q<k?campur(x):q===k?campur(x)+'" class="klt':ABU));pesan('');wAlat()}
function sebut(r){const s=[];for(const c in CAT)if(r.includes(c))s.push([...r].filter(x=>x===c).length+' '+CAT[c][0].toLowerCase());return s.length>1?s.slice(0,-1).join(', ')+' dan '+s.at(-1):s[0]}
function kira(m,t){let lb=null,kr=null,a=0,b=0;for(const c in CAT){const d=porsi(m,c)-porsi(t,c);if(d>a){a=d;lb=c}if(-d>b){b=-d;kr=c}}if(lb&&!t.includes(lb))return `Warna ini tidak memakai <b>${CAT[lb][0].toLowerCase()}</b>.`;if(kr&&!m.includes(kr))return 'Hampir! Masih ada satu warna cat yang belum kamu tuang.';return `Warna catnya sudah tepat. Sekarang kurangi <b>${CAT[lb][0].toLowerCase()}</b> atau tambah <b>${CAT[kr][0].toLowerCase()}</b>.`}
function temu(r){const n=namaW(r);if(n&&!S.warna[n[0]]){S.warna[n[0]]=1;S.tetes+=2;simpan();tetes();return n}return null}
AKSI.cocok=()=>{if(W.kunci||!W.m)return;catat('campur');const t=W.r[W.k],baru=temu(W.m);if(samaR(W.m,t)||beda(campur(W.m),campur(t))<9){W.kunci=true;sfx('ok');const n=namaW(t);pesan(`Tepat! Ini warna <b>${n[1].toLowerCase()}</b>.${baru?' Warna baru masuk ke Buku Warna!':''}`,'ya');
    $('#gb').innerHTML=gbrLks(W.i,W.r.map((x,q)=>q<=W.k?campur(x):ABU));const ini=W;setTimeout(()=>{if(W!==ini||!$('#gb'))return;if(++W.k<3)wSoal();else{const s=gbrLks(W.i,W.r.map(campur));selesai('warna',W.i,W.salah,{html:s,judul:LKS[W.i][0]+' berwarna lagi!',nama:LKS[W.i][0],jenis:'Campur warna',img:()=>svgJpg(s,1000,800)})}},1500)}
  else{W.salah++;W.coba++;sfx('no');pesan(kira(W.m,t)+(baru?` Tapi kamu menemukan <b>${baru[1].toLowerCase()}</b>!`:''),'no')}};
AKSI.bantuW=()=>{if(W.kunci)return;const t=W.r[W.k],j=[...new Set(t)].map(c=>CAT[c][0].toLowerCase());W.bt=W.bt===W.k+'a'?W.k+'b':W.k+'a';sfx('tap');
  if(W.bt===W.k+'a')pesan(j.length===1?`Warna ini tidak perlu dicampur. Cukup <b>${j[0]}</b>.`:`Kamu perlu cat <b>${j.slice(0,-1).join(', ')} dan ${j.at(-1)}</b>. Coba tebak banyaknya, ya.`);else{W.salah++;pesan(`Tuang <b>${sebut(t)}</b>.`)}};
BEBAS.warna=()=>{W={m:'',max:8,bebas:1};layar('Campur Bebas',()=>keRuang('warna'),papan('<div class="bkw" id="bw"></div>',`${tanya('Tuang cat apa saja, lalu tekan <b>Aduk</b>. Setiap warna baru membangunkan makhluk cat!')}${ALAT_W('MKBPH','<button class="btn g" data-a="aduk">Aduk</button>').replace('data-a="aduk"','data-a="cocok" data-v="b"')}`,'lebar'),'warna');bkWarna($('#bw'));wAlat()};
const cocokLv=AKSI.cocok;AKSI.cocok=v=>{if(v!=='b')return cocokLv();if(!W.m)return;catat('campur');const n=namaW(W.m),b=temu(W.m);
  if(b){sfx('kotak');pesan(`Warna baru: <b>${b[1]}</b>! +2 tetes cat.`,'ya');bkWarna($('#bw'),b[0]);if(Object.keys(S.warna).length===24){konfeti();toast('Semua 24 warna sudah kamu temukan!')}}
  else if(n){sfx('ok');pesan(`Ini <b>${n[1].toLowerCase()}</b>. Kamu sudah menemukannya.`)}else{sfx('tap');pesan('Warna yang menarik, tapi makhluknya belum bangun. Coba takaran yang lebih sederhana.')}};
function bkWarna(e,br){e.innerHTML=`<h2>Buku Warna <small>${Object.keys(S.warna).length} dari 24</small></h2><div class="mkl">${WARNA.map((w,i)=>S.warna[w[0]]?`<div class="${br===w[0]?'baru':''}">${blob(campur(w[0]),i)}<b>${w[1]}</b><small>${[...w[0]].map(c=>`<i style="background:${CAT[c][1]}"></i>`).join('')}</small></div>`:`<div class="no">${svg('0 0 100 104',pa(BADAN[i%4],'#cdd4dc')+`<text x="50" y="68" text-anchor="middle" font-size="44" font-weight="800" fill="#fff" font-family="sans-serif">?</text>`)}<b>${w[0].length} tetes</b></div>`).join('')}</div>`}
