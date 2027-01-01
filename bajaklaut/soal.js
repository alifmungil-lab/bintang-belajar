// Pembuat soal. Tiap soal terdiri atas langkah (steps).
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const X='×',T2=':',SL='<span class="slot">?</span>';
const titik=(a,b)=>`<div class="dots" style="--c:${b}">${'<i></i>'.repeat(a*b)}</div>`;
// ---------- bantuan ----------
function trik(a,b){const p=a*b;if(a===1||b===1)return `Dikali 1, hasilnya tetap <b>${p}</b>.`;
  if(b===10||a===10)return `Dikali 10: tambahkan satu nol. Jadi <b>${p}</b>.`;
  const t=[9,5,2,4,3,6,8,7].find(x=>x===a||x===b),n=t===a?b:a;
  return {9:`10 ${X} ${n} = ${10*n}, kurangi ${n}. Jadi <b>${p}</b>`,5:`10 ${X} ${n} = ${10*n}, setengahnya <b>${p}</b>`,2:`${n} + ${n} = <b>${p}</b>`,4:`${n} + ${n} = ${2*n}, lalu ${2*n} + ${2*n} = <b>${p}</b>`,
    3:`2 ${X} ${n} = ${2*n}, tambah ${n} lagi = <b>${p}</b>`,6:`5 ${X} ${n} = ${5*n}, tambah ${n} lagi = <b>${p}</b>`,8:`5 ${X} ${n} = ${5*n} dan 3 ${X} ${n} = ${3*n}. Jumlahnya <b>${p}</b>`,7:`5 ${X} ${n} = ${5*n} dan 2 ${X} ${n} = ${2*n}. Jumlahnya <b>${p}</b>`}[t]}
const lompat=(b,n)=>[...Array(Math.max(0,n))].map((_,i)=>b*(i+1)).join(', ');
const bk1=(a,b)=>a===0||b===0?'Nol dikali berapa pun hasilnya nol.':`<div class="help2">${titik(a,b)}<div>${a} baris, tiap baris ${b}.<br>${a>1?`Hitung lompat ${b}: ${lompat(b,a-1)}, <b>…?</b>`:'Hanya ada satu baris.'}</div></div>`;
const bk2=(a,b)=>a===0||b===0?`${a} ${X} ${b} = <b>0</b>`:`<b class="xl">${a} ${X} ${b} = ${a*b}</b><br>Cara cepat: ${trik(a,b)}`;
// ---------- pembuat angka ----------
function angka(j){for(;;){let a,b;
  if(j==='kali'){a=ri(2,9);b=ri(2,9);return [a,b]}
  if(j==='puluhan'){a=ri(2,9)*10;b=ri(2,6);return [a,b]}
  if(j==='tanpa'){a=ri(11,44);b=ri(2,4);if(a%10&&(a%10)*b<10&&Math.floor(a/10)*b<10)return [a,b]}
  else if(j==='tanpa2'){a=ri(21,93);b=ri(2,6);if(a%10&&(a%10)*b<10)return [a,b]}
  else if(j==='simpan1'){a=ri(12,29);b=ri(3,7);if((a%10)*b>9&&a*b<100)return [a,b]}
  else if(j==='simpan'){a=ri(23,99);b=ri(3,9);if((a%10)*b>9&&a*b>99)return [a,b]}
  else if(j==='ratus'){a=ri(112,433);b=ri(2,3);if(a%10&&(a%10)*b<10&&(Math.floor(a/10)%10)*b<10)return [a,b]}
  else if(j==='ratus2'){a=ri(113,489);b=ri(2,6);if((a%10)*b>9&&a*b<2000)return [a,b]}
  else if(j==='dua1'){a=ri(11,43);b=ri(11,32);const [x,y,u,v]=[a%10,Math.floor(a/10),b%10,Math.floor(b/10)];if(x&&u&&x*u<10&&y*u<10&&x*v<10&&y*v<10&&a!==b)return [a,b]}
  else if(j==='dua2'){a=ri(13,48);b=ri(12,35);const x=a%10,u=b%10;if(x&&u&&x*u>9&&a*b<1500)return [a,b]}
  else if(j==='bagi'){b=ri(2,9);return [b*ri(2,9),b]}
  else if(j==='sisa'){b=ri(3,9);const d=ri(2,9);return [b*d+ri(1,b-1),b]}
  else if(j==='bagipul'){b=ri(2,4);const t=ri(1,Math.floor(9/b)),o=ri(0,Math.floor(9/b));if(t*10+o>10)return [(t*10+o)*b,b]}
  else if(j==='bagipul2'){b=ri(2,6);const d=ri(12,29);if(d*b<100&&Math.floor(d*b/10)%b)return [d*b,b]}
  else throw Error(j)}}
const MP={kali:'kali',puluhan:'kali',tanpa:'tanpa',tanpa2:'tanpa',simpan1:'simpan',simpan:'simpan',ratus:'ratus',ratus2:'ratus',dua1:'dua',dua2:'dua',bagi:'bagi',sisa:'sisa',bagipul:'bagipul',bagipul2:'bagipul'};
// ---------- soal pendek (gerbang dan gali) ----------
const urai=a=>{const s=String(a);return [...s].map((c,i)=>+c*10**(s.length-1-i)).filter(Boolean)};
function pendek(j){const [a,b]=angka(j),sk=MP[j];let t,ans,w=[],h1,h2;
  if(['bagi','bagipul'].includes(sk)){const d=a/b;t=`${a} ${T2} ${b}`;ans=String(d);w=[d+1,d-1,d+2,d+10,d>12?d-10:d+3,a-b];
    if(sk==='bagi'){h1=`${b} dikali berapa supaya hasilnya ${a}? Hitung lompat ${b}: ${lompat(b,Math.min(d-1,8))}, <b>…</b>`;h2=`${d} ${X} ${b} = ${a}, jadi <b>${a} ${T2} ${b} = ${d}</b>.`}
    else{const p=Math.floor(Math.floor(a/10)/b)*b*10,r=a-p;h1=r?`Pecah dulu: ${a} = ${p} + ${r}. Bagi satu per satu dengan ${b}, lalu jumlahkan.`:`Tutup angka nolnya: ${p/10} ${T2} ${b}, lalu tambahkan satu nol.`;h2=r?`${p} ${T2} ${b} = ${p/b} dan ${r} ${T2} ${b} = ${r/b}. Jumlahnya <b>${d}</b>.`:`${p/10} ${T2} ${b} = ${p/10/b}, tambahkan satu nol: <b>${d}</b>.`}}
  else if(sk==='sisa'){const d=Math.floor(a/b),s=a%b,f=(x,y)=>`${x} sisa ${y}`;t=`${a} ${T2} ${b}`;ans=f(d,s);w=[f(d,s>1?s-1:s+1),f(d+1,s),f(d-1,s),f(d,s+1<b?s+1:0)];if(d>1)w.push(f(d-1,s+b));
    h1=`Cari hasil kali ${b} yang paling dekat dengan ${a}, tapi tidak lebih: ${lompat(b,d+1)}. Sisa harus lebih kecil dari ${b}.`;h2=`${d} ${X} ${b} = ${d*b}. ${a} − ${d*b} = ${s}. Jadi <b>${ans}</b>.`}
  else{const p=a*b;t=`${a} ${X} ${b}`;ans=String(p);w=[p+10,p-10,p+b,p-b,p+1];if(p>99)w.push(p+100,p-100);
    if(sk!=='kali'){const o=a%10;if(o*b>9)w.push(p-Math.floor(o*b/10)*10)}
    if(j==='kali'){h1=bk1(a,b);h2=bk2(a,b)}else if(j==='puluhan'){h1=`Tutup dulu nolnya. Hitung ${a/10} ${X} ${b}, lalu tambahkan satu nol.`;h2=`${a/10} ${X} ${b} = ${a/10*b}, tambahkan satu nol: <b>${p}</b>.`;w.push(a/10*b)}
    else{const u=urai(a);h1=`Uraikan: ${u.map(x=>`${x} ${X} ${b}`).join(', lalu ')}. Jumlahkan hasilnya.`;h2=`${u.map(x=>x*b).join(' + ')} = <b>${p}</b>.`}}
  w=[...new Set(w.map(String))].filter(x=>x!==ans&&!(+x<=0));
  return {sk,t,ans,w,h1,h2,a,b}}
// ---------- soal meriam ----------
function satu(j){const s=pendek(j),{a,b}=s;
  if(j==='kali'||j==='puluhan')return {sk:s.sk,key:s.t,steps:[{q:`${s.t} = ${SL}`,ans:a*b,h1:s.h1,h2:s.h2}]};
  if(j==='bagi')return {sk:'bagi',key:s.t,steps:[{q:`${s.t} = ${SL}`,ans:a/b,h1:s.h1,h2:s.h2}]};
  if(j==='sisa'){const d=Math.floor(a/b),r=a%b;return {sk:'sisa',key:s.t,steps:[{q:`${s.t} = ${SL} <small>sisa …</small>`,sub:'Cari hasilnya dulu',ans:d,h1:s.h1,h2:`${d} ${X} ${b} = ${d*b}, masih cukup. ${d+1} ${X} ${b} = ${(d+1)*b}, kebanyakan. Jadi hasilnya <b>${d}</b>.`},
    {q:`${s.t} = ${d} <small>sisa</small> ${SL}`,sub:'Sekarang sisanya',ans:r,h1:`${d} ${X} ${b} = ${d*b}. Berapa lagi supaya sampai ${a}?`,h2:`${a} − ${d*b} = <b>${r}</b>. Periksa: ${r} lebih kecil dari ${b}.`,say:'Sisanya untuk Beo!'}]}}
  const p=Math.floor(Math.floor(a/10)/b)*b*10,r=a-p,d=a/b;
  if(!r)return {sk:'bagipul',key:s.t,steps:[{q:`${s.t} = ${SL}`,ans:d,h1:s.h1,h2:s.h2}]};
  return {sk:'bagipul',key:s.t,pecah:[a,b,p,r],steps:[{q:`${p} ${T2} ${b} = ${SL}`,ans:p/b,h1:`Hitung ${p/10} ${T2} ${b}, lalu tambahkan satu nol.`,h2:`${p/10} ${T2} ${b} = ${p/10/b}, jadi ${p} ${T2} ${b} = <b>${p/b}</b>.`},
    {q:`${r} ${T2} ${b} = ${SL}`,ans:r/b,h1:`${b} dikali berapa supaya hasilnya ${r}? ${lompat(b,Math.max(1,r/b-1))}, <b>…</b>`,h2:`${r/b} ${X} ${b} = ${r}, jadi <b>${r/b}</b>.`},
    {q:`${p/b} + ${r/b} = ${SL}`,ans:d,h1:'Jumlahkan kedua hasil tadi.',h2:`${p/b} + ${r/b} = <b>${d}</b>. Jadi ${a} ${T2} ${b} = ${d}.`}]}}
const TEMPAT=['satuan','puluhan','ratusan'];
// langkah bersusun satu baris: a × b dengan b satu angka, ditulis di baris r mulai kolom g
function baris(a,b,mode,r=0,g=0,awal=''){const d=String(a).split('').reverse().map(Number),st=[];let c=0;
  d.forEach((x,i)=>{const p=x*b,t=p+c,last=i===d.length-1,cc=c,tulis={r,at:g+i,v:last?t:t%10},simpan=!last&&t>9?{at:i+1,v:Math.floor(t/10)}:null;
    const say=last?`Tulis ${t}.`:t>9?`Tulis ${t%10}, simpan ${Math.floor(t/10)}.`:`Tulis ${t}.`,hi={ha:i,hb:g,tr:r,at:g+i,n:last?String(t).length:1};
    if(mode==='pandu'){
      st.push({...hi,q:`${x} ${X} ${b} = ${SL}`,sub:`${i===0?awal:''}Kalikan angka ${TEMPAT[i]}`,ans:p,...(cc?{}:{tulis,simpan,say}),h1:bk1(x,b),h2:bk2(x,b)});
      if(cc)st.push({...hi,hc:i,q:`${p} + ${cc} = ${SL}`,sub:`Tambah simpanan ${cc}`,ans:t,tulis,simpan,say,h1:`Mulai dari ${p}, maju ${cc} langkah.`,h2:`${p} + ${cc} = <b>${t}</b>`})}
    else{const cara=`Hitung <b>${x} ${X} ${b}</b>${cc?`, lalu tambah simpanan ${cc}`:''}.`,hs=cc?`${x} ${X} ${b} = ${p}, ditambah ${cc} menjadi ${t}.`:`${x} ${X} ${b} = ${p}.`;
      st.push({...hi,sel:1,q:'Isi kotak yang menyala',sub:last&&t>9?`${TEMPAT[i+1]||'ribuan'} dan ${TEMPAT[i]}`:TEMPAT[i],ans:last?t:t%10,tulis,h1:cara+(!last&&t>9?' Tulis angka satuannya saja di sini.':''),h2:`${hs} <b>Tulis ${last?t:t%10}</b>.`});
      if(simpan)st.push({car:i+1,sel:1,n:1,q:'Berapa yang disimpan?',sub:`Kotak kecil di atas ${TEMPAT[i+1]}`,ans:simpan.v,simpan,h1:`${hs} Angka puluhannya disimpan.`,h2:`${hs} <b>Simpan ${simpan.v}</b>.`})}
    c=last?0:Math.floor(t/10)});return st}
function susun(j,mode){const [a,b]=angka(j);return {sk:MP[j],key:`${a} ${X} ${b}`,a,b,col:1,steps:baris(a,b,mode)}}
function susun2(j,mode){const [a,b]=angka(j),u=b%10,v=Math.floor(b/10),p0=a*u,p1=a*v*10,p=a*b;let st;
  if(mode==='pandu'){const r2=baris(a,v,'pandu',1,1,`Baris kedua, kalikan dengan ${v} puluhan. `);r2[0].pra=1;st=[...baris(a,u,'pandu'),...r2]}
  else st=[{hbs:0,tr:0,at:0,n:String(p0).length,sel:1,q:'Isi baris pertama',sub:`${a} ${X} ${u}`,ans:p0,tulis:{r:0,at:0,v:p0},h1:`Kalikan ${a} dengan satuannya dulu: ${urai(a).map(x=>`${x} ${X} ${u}`).join(', lalu ')}.`,h2:`${urai(a).map(x=>x*u).join(' + ')} = <b>${p0}</b>`},
    {hbs:1,tr:1,at:0,n:String(p1).length,sel:1,q:'Isi baris kedua',sub:`${a} ${X} ${v*10}`,ans:p1,tulis:{r:1,at:0,v:p1},h1:`Hitung ${a} ${X} ${v}, lalu tambahkan satu nol, karena ${v} di sini artinya ${v*10}.`,h2:`${a} ${X} ${v} = ${a*v}, tambahkan satu nol: <b>${p1}</b>`}];
  st.push({tr:2,at:0,n:String(p).length,sel:1,q:'Jumlahkan kedua baris',sub:`${p0} + ${p1}`,ans:p,tulis:{r:2,at:0,v:p},h1:'Jumlahkan dari satuan, lalu puluhan, lalu ratusan.',h2:`${p0} + ${p1} = <b>${p}</b>. Jadi ${a} ${X} ${b} = ${p}.`});
  return {sk:'dua',key:`${a} ${X} ${b}`,a,b,col:2,steps:st}}
function soal(g){const [j,m]=g.split(':');return j.startsWith('dua')?susun2(j,m||'pandu'):m?susun(j,m):['tanpa','tanpa2','simpan','simpan1','ratus','ratus2'].includes(j)?susun(j,'pandu'):satu(j)}
// gambar susunan sampai langkah ke-si; inp = angka yang sedang diketik
function kolom(q,si,inp='',diam=false){const {a,b,steps}=q,hs=String(a*b),w=q.col===2?hs.length:Math.max(hs.length,String(a).length),R=[[],[],[]];let car=[];const s=diam?null:steps[si];
  steps.slice(0,si+1).forEach((x,i)=>{if(x.pra){car=[];R[1][0]='0'}if(i===si)return;if(x.tulis)String(x.tulis.v).split('').reverse().forEach((c,k)=>R[x.tulis.r][x.tulis.at+k]=c);if(x.simpan)car[x.simpan.at]=x.simpan.v;if(q.col===2&&x.tulis&&x.tulis.r<1&&steps[i+1]&&steps[i+1].tr===1)car=[]});
  if(s&&s.tr===2)car=[];
  const A=String(a).split('').reverse(),Bb=String(b).split('').reverse(),ket=inp.split('').reverse();
  const row=f=>[...Array(w)].map((_,k)=>f(w-1-k)).join('');
  const on=(r,i)=>s&&s.car==null&&s.tr===r&&i>=s.at&&i<s.at+s.n;
  const brs=(r,op='')=>`<span class="op">${op}</span>`+row(i=>{const o=on(r,i),n=o&&s.sel&&ket[i-s.at]!=null;return `<span class="res ${o?'now':''} ${n?'isi':''}">${n?ket[i-s.at]:R[r][i]??''}</span>`});
  const pc=q.steps.some(x=>x.simpan);
  return `<div class="col" style="--w:${w}" role="img" aria-label="${a} kali ${b} bersusun">${pc?`<span></span>${row(i=>{const o=s&&s.car===i;return `<span class="car ${o||(s&&s.hc===i)?'hi':''} ${car[i]!=null||o?'has':''}">${o?ket[0]??'':car[i]??''}</span>`})}`:''}
   <span></span>${row(i=>`<span class="${s&&(s.ha===i||s.hbs!=null&&i<A.length)?'hi':''}">${A[i]??''}</span>`)}<span class="op">${X}</span>${row(i=>`<span class="${s&&s.car==null&&s.hc==null&&(s.hb===i&&s.ha!=null||s.hbs===i)?'hi':''}">${Bb[i]??''}</span>`)}<hr>${q.col===2?brs(0)+brs(1,'+')+'<hr>'+brs(2):brs(0)}</div>`}
// ---------- surat botol ----------
const NM=['Momo','Kuku','Bobi','Tutu','Paku','Gaga','Rara','Beru','Kodi'];
function surat(g){const n=pick(NM);
  if(g==='kali'){const b=ri(3,6),[a]=[angka(pick(['tanpa','simpan1']))[0]];
    const t=pick([`Di gudang ada ${b} peti. Tiap peti berisi ${a} koin emas. Berapa koin semuanya?`,`${n} berlayar selama ${b} hari. Setiap hari kapalnya maju ${a} mil. Berapa mil seluruhnya?`,`Ada ${b} kapal di pelabuhan. Tiap kapal membawa ${a} kelapa. Berapa kelapa semuanya?`,`${n} menjahit ${b} layar. Tiap layar perlu ${a} meter tali. Berapa meter tali yang diperlukan?`,`Harga satu teropong ${a} koin. ${n} membeli ${b} teropong. Berapa koin yang harus dibayar?`]);
    return {t,op:X,a:b,b:a,ans:a*b}}
  if(g==='bagi'){const [a,b]=angka('bagi');const t=pick([`${a} mangga dibagikan sama banyak kepada ${b} awak. Berapa mangga untuk tiap awak?`,`${n} punya ${a} ikan. Ikan itu dimasukkan ke ember, tiap ember ${b} ikan. Berapa ember yang diperlukan?`,`Tali sepanjang ${a} meter dipotong menjadi ${b} bagian sama panjang. Berapa meter tiap potong?`,`${a} awak berbaris dalam ${b} baris yang sama banyak. Berapa awak di tiap baris?`]);
    return {t,op:T2,a,b,ans:a/b}}
  const [a,b]=angka('sisa'),d=Math.floor(a/b),r=a%b;
  if(g==='sisa'){const t=pick([`${a} koin dibagikan sama banyak kepada ${b} awak. Berapa koin untuk tiap awak, dan berapa sisanya?`,`${n} memasukkan ${a} kerang ke kantong, tiap kantong ${b} kerang. Berapa kantong yang penuh, dan berapa kerang sisanya?`,`Ada ${a} pisang untuk ${b} monyet. Semua mendapat sama banyak. Berapa pisang untuk tiap monyet, dan berapa sisanya?`]);
    return {t,op:T2,a,b,ans:d,sisa:r}}
  const lebih=Math.random()<.5,v=lebih?pick([[`Satu sekoci muat ${b} awak. Ada ${a} awak yang mau ke pulau. Paling sedikit berapa sekoci supaya semua ikut?`,'sekoci','awak'],[`Satu peti muat ${b} buku. ${n} punya ${a} buku. Paling sedikit berapa peti supaya semua buku masuk?`,'peti','buku']]):pick([[`Satu kalung perlu ${b} mutiara. ${n} punya ${a} mutiara. Berapa kalung utuh yang bisa dibuat?`,'kalung','mutiara'],[`Satu bendera perlu ${b} meter kain. Ada ${a} meter kain. Berapa bendera utuh yang bisa dijahit?`,'bendera','meter kain']]);
  return {t:v[0],op:T2,a,b,ans:d,sisa:r,tafsir:lebih?d+1:d,lebih,bd:v[1],sb:v[2]}}
function langkahSurat(s){const {a,b,op}=s,k=(x,o,y)=>`${x} ${o} ${y}`,bs=op===X?`${b} ${X} ${a}`:k(a,T2,b);
  const st=[{ui:'opsi',q:'Kalimat matematikanya yang mana?',ans:k(a,op,b),opts:shuffle([k(a,X,b),k(Math.max(a,b),T2,Math.min(a,b)),k(a,'+',b),k(Math.max(a,b),'−',Math.min(a,b))]),h1:op===X?'Setiap kelompok isinya sama banyak, dan kita mencari <b>semuanya</b>. Itu perkalian.':'Banyak benda <b>dibagi</b> sama rata atau dikelompokkan sama banyak. Itu pembagian.',h2:`Jawabannya <b>${k(a,op,b)}</b>.`}];
  if(op===X)st.push({q:`${k(a,X,b)} = ${SL}`,sub:b>9?`Sama dengan ${bs}. Boleh dihitung bersusun di kertas coretan.`:'',ans:s.ans,h1:`Uraikan: ${urai(b).map(x=>`${x} ${X} ${a}`).join(', lalu ')}. Jumlahkan.`,h2:`${urai(b).map(x=>x*a).join(' + ')} = <b>${s.ans}</b>`});
  else{st.push({q:`${k(a,T2,b)} = ${SL}${s.sisa?' <small>sisa …</small>':''}`,ans:s.ans,h1:`Hitung lompat ${b}, jangan lebih dari ${a}: ${lompat(b,s.ans+(s.sisa?1:-1))}${s.sisa?'':', <b>…</b>'}`,h2:`${s.ans} ${X} ${b} = ${s.ans*b}. Hasilnya <b>${s.ans}</b>.`});
    if(s.sisa)st.push({q:`${k(a,T2,b)} = ${s.ans} <small>sisa</small> ${SL}`,ans:s.sisa,h1:`${s.ans} ${X} ${b} = ${s.ans*b}. Berapa lagi sampai ${a}?`,h2:`${a} − ${s.ans*b} = <b>${s.sisa}</b>`})}
  if(s.tafsir)st.push({q:`Jadi, jawaban suratnya ${SL} ${s.bd}`,sub:'Pikirkan sisanya, ya!',ans:s.tafsir,h1:`Hasilnya ${s.ans} sisa ${s.sisa}. ${s.lebih?`Sisa ${s.sisa} ${s.sb} tidak boleh ditinggal. Perlu tambahan?`:`Apakah sisa ${s.sisa} ${s.sb} cukup untuk satu ${s.bd} lagi?`}`,h2:s.lebih?`${s.ans} ${s.bd} penuh, dan ${s.sisa} ${s.sb} sisanya perlu 1 ${s.bd} lagi. Jadi <b>${s.tafsir} ${s.bd}</b>.`:`Sisa ${s.sisa} ${s.sb} tidak cukup untuk satu ${s.bd} lagi. Jadi tetap <b>${s.tafsir} ${s.bd}</b>.`});
  return st}
