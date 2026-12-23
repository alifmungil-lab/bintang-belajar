// Pembuat soal. Setiap soal punya satu atau beberapa langkah (steps).
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const T='×';

function wrongs(ans,cand,n=3){const s=new Set();for(const c of shuffle(cand))if(c>0&&c!==ans&&s.size<n)s.add(c);
  let k=1;while(s.size<n){const c=ans+(k%2?k:-k);if(c>0&&c!==ans)s.add(c);k++}return [...s]}
const opts=(ans,cand)=>shuffle([ans,...wrongs(ans,cand)]);

// cara cepat untuk tiap perkalian
function trik(a,b){const p=a*b;
  if(a===1||b===1)return `Dikali 1, hasilnya tetap <b>${p}</b>.`;
  if(b===10||a===10){const n=b===10?a:b;return `Dikali 10: tulis ${n}, lalu tambahkan satu nol. Jadi <b>${p}</b>.`}
  const t=[9,5,2,4,3,6,8,7].find(x=>x===a||x===b),n=t===a?b:a;
  return {9:`10 ${T} ${n} = ${10*n}, lalu kurangi ${n}. ${10*n} − ${n} = <b>${p}</b>`,
    5:`5 itu setengahnya 10. 10 ${T} ${n} = ${10*n}, setengahnya <b>${p}</b>`,
    2:`Dikali 2 berarti dobel. ${n} + ${n} = <b>${p}</b>`,
    4:`Dobel dua kali. ${n} + ${n} = ${2*n}, lalu ${2*n} + ${2*n} = <b>${p}</b>`,
    3:`2 ${T} ${n} = ${2*n}, tambah ${n} lagi. ${2*n} + ${n} = <b>${p}</b>`,
    6:`5 ${T} ${n} = ${5*n}, tambah ${n} lagi. ${5*n} + ${n} = <b>${p}</b>`,
    8:`5 ${T} ${n} = ${5*n} dan 3 ${T} ${n} = ${3*n}. ${5*n} + ${3*n} = <b>${p}</b>`,
    7:`5 ${T} ${n} = ${5*n} dan 2 ${T} ${n} = ${2*n}. ${5*n} + ${2*n} = <b>${p}</b>`}[t]}
const titik=(a,b)=>`<div class="dots" style="--c:${b}">${('<i></i>'.repeat(b)+'').repeat(a)}</div>`;
// bantuan 1: gambar dan lompatan tanpa hasil akhir; bantuan 2: hasil dan cara cepat
function bantu1(a,b){const l=[];for(let i=1;i<a;i++)l.push(i*b);
  return `<div class="help2">${titik(a,b)}<div><b>${a} ${T} ${b}</b> artinya ${a} baris berisi ${b}.<br>${a>1?`Hitung lompat ${b}: ${l.join(', ')}, <b>…?</b>`:`Hanya ada satu baris.`}</div></div>`}
function bantu2(a,b){return `<div class="help2">${titik(a,b)}<div><b class="xl">${a} ${T} ${b} = ${a*b}</b><br>Cara cepat: ${trik(a,b)}</div></div>`}

function fakta(a,b,kind){const p=a*b,f=[a,b],near=[(a+1)*b,(a-1)*b,a*(b+1),a*(b-1),p+10,p-10,p+1,p-2,a+b];
  const base={kind:'tabel',fact:f,key:`${a}x${b}`};
  const h1=bantu1(a,b),h2=bantu2(a,b);
  if(kind==='hilang')return {...base,steps:[{q:`${a} ${T} <span class="slot">?</span> = ${p}`,ans:b,ui:'opsi',opts:opts(b,[b+1,b-1,b+2,b-2,a]),h1:`${a} dikali berapa supaya hasilnya ${p}? Hitung lompat ${a}: ${[...Array(Math.min(b-1,9))].map((_,i)=>a*(i+1)).join(', ')}${b>1?', ':''}<b>…</b> Berapa lompatan sampai ${p}?`,h2}]};
  if(kind==='gambar')return {...base,steps:[{q:`${titik(a,b)}<div class="cap">${a} baris, tiap baris ${b}. Berapa semuanya?</div>`,vis:true,ans:p,ui:'opsi',opts:opts(p,near),h1:`Ada ${a} baris berisi ${b}, jadi hitung <b>${a} ${T} ${b}</b>.`,h2}]};
  if(kind==='jumlah')return {...base,steps:[{q:`<span class="long">${Array(a).fill(b).join(' + ')}</span>`,sub:'Sama dengan perkalian yang mana?',ans:`${a} ${T} ${b}`,ui:'opsi',opts:shuffle([`${a} ${T} ${b}`,...wrongsT(a,b)]),h1:`Angka ${b} muncul berapa kali? Tulis banyaknya di depan tanda kali.`,h2:`Angka ${b} muncul ${a} kali, jadi <b>${a} ${T} ${b} = ${p}</b>.`}]};
  if(kind==='pasang'){const n=pasangan(a,b);return {...base,steps:[{q:`<span class="slot">?</span> ${T} <span class="slot">?</span> = ${p}`,sub:`Pilih 2 kartu yang hasil kalinya ${p}`,ans:p,ui:'pasang',opts:n,h1:`Coba ${a} dikali berapa hasilnya ${p}?`,h2}]}}
  return {...base,steps:[{q:`${a} ${T} ${b} = <span class="slot">?</span>`,ans:p,ui:kind==='ketik'?'angka':'opsi',opts:opts(p,near),h1,h2}]}}
function wrongsT(a,b){const s=new Set();[[a+1,b],[a,b+1],[a-1,b],[a+1,b+1],[a,b-1],[a+2,b]].forEach(([x,y])=>{if(x>0&&y>0&&x*y!==a*b)s.add(`${x} ${T} ${y}`)});return shuffle([...s]).slice(0,3)}
function pasangan(a,b){const s=[a,b];while(s.length<6){const n=ri(2,10);if(s.filter(x=>x===n).length<1)s.push(n)}return shuffle(s)}

// perkalian puluhan
function puluhan(a,b){const d=a/10,p=a*b;return {kind:'puluhan',key:`${a}x${b}`,steps:[{q:`${a} ${T} ${b} = <span class="slot">?</span>`,ans:p,ui:pick(['opsi','angka']),opts:opts(p,[d*b,p+10,p-10,p+b*10,(d+1)*b*10,a+b]),
  h1:`Tutup dulu angka nol pada ${a}. Hitung <b>${d} ${T} ${b}</b>, lalu tambahkan satu nol.`,h2:`${d} ${T} ${b} = ${d*b}. Tambahkan satu nol: <b class="xl">${a} ${T} ${b} = ${p}</b>`}]}}
// menguraikan
function urai(a,b){const t=Math.floor(a/10)*10,o=a%10;return {kind:'urai',key:`${a}x${b}`,a,b,steps:[
  {q:`${t} ${T} ${b} = <span class="slot">?</span>`,ans:t*b,ui:'angka',h1:`Hitung ${t/10} ${T} ${b}, lalu tambahkan satu nol.`,h2:`${t/10} ${T} ${b} = ${t/10*b}, tambahkan satu nol: <b>${t*b}</b>`},
  {q:`${o} ${T} ${b} = <span class="slot">?</span>`,ans:o*b,ui:'angka',fact:[o,b],h1:bantu1(o,b),h2:bantu2(o,b)},
  {q:`${t*b} + ${o*b} = <span class="slot">?</span>`,ans:a*b,ui:'angka',h1:'Jumlahkan kedua hasil tadi.',h2:`${t*b} + ${o*b} = <b class="xl">${a*b}</b>. Jadi ${a} ${T} ${b} = ${a*b}.`}]}}
// bersusun: dipandu (langkah demi langkah) atau sendiri (isi kotak)
const TEMPAT=['satuan','puluhan','ratusan'];
function susun(a,b,mode){const d=String(a).split('').reverse().map(Number),steps=[];let c=0;
  d.forEach((x,i)=>{const p=x*b,t=p+c,last=i===d.length-1,cc=c,fill={};
    if(last)fill.res=[i,t];else{fill.res=[i,t%10];fill.car=[i+1,Math.floor(t/10)]}
    const tulis=last?`Tulis ${t}.`:t>9?`Tulis ${t%10}, simpan ${Math.floor(t/10)}.`:`Tulis ${t}.`;
    if(mode==='pandu'){
      steps.push({q:`${x} ${T} ${b} = <span class="slot">?</span>`,sub:`Kalikan ${TEMPAT[i]}`,ans:p,ui:'angka',at:i,fact:x&&x<11?[x,b]:null,fill:cc?null:fill,say:cc?'':tulis,h1:x?bantu1(x,b):'Nol dikali berapa pun hasilnya nol.',h2:x?bantu2(x,b):`0 ${T} ${b} = <b>0</b>`});
      if(cc)steps.push({q:`${p} + ${cc} = <span class="slot">?</span>`,sub:`Tambah simpanan ${cc}`,ans:t,ui:'angka',at:i,carHi:i,fill,say:tulis,h1:`Mulai dari ${p}, maju ${cc} langkah.`,h2:`${p} + ${cc} = <b>${t}</b>`});
    }else{
      const cara=cc?`Hitung <b>${x} ${T} ${b}</b>, lalu tambah simpanan ${cc}.`:`Hitung <b>${x} ${T} ${b}</b>.`,hasil=cc?`${x} ${T} ${b} = ${p}, ditambah ${cc} menjadi ${t}.`:`${x} ${T} ${b} = ${p}.`;
      if(last)steps.push({q:'Isi kotak yang menyala',sub:`Kotak ${i<2&&t>9?TEMPAT[i+1]+' dan ':''}${TEMPAT[i]}`,ans:t,ui:'angka',at:i,cell:'res',fill,h1:cara,h2:`${hasil} <b>Tulis ${t}</b>.`});
      else{steps.push({q:'Isi kotak yang menyala',sub:`Kotak ${TEMPAT[i]}`,ans:t%10,ui:'angka',at:i,cell:'res',fill:{res:fill.res},h1:cara+(t>9?' Tulis angka satuannya saja di kotak ini.':''),h2:`${hasil} <b>Tulis ${t%10}</b>${t>9?`, nanti simpan ${Math.floor(t/10)}`:''}.`});
        if(t>9)steps.push({q:'Berapa yang disimpan?',sub:`Kotak kecil di atas ${TEMPAT[i+1]}`,ans:Math.floor(t/10),ui:'angka',at:i+1,cell:'car',fill:{car:fill.car},h1:`${hasil} Angka puluhannya disimpan.`,h2:`${hasil} <b>Simpan ${Math.floor(t/10)}</b>.`})}
    }
    c=last?0:Math.floor(t/10)});
  const carry=d.length>1&&d[0]*b>9;
  return {kind:d.length>2?'ratusan':carry?'simpan':'tanpa',key:`${a}x${b}`,a,b,col:true,steps}}
function kolom(q,si){ // gambar susunan sampai langkah ke-si
  const {a,b,steps}=q,n=String(a).length,w=String(a*b).length>n?n+1:n,res=Array(w).fill(''),car=Array(w).fill('');
  steps.slice(0,si).forEach(s=>{if(s.fill?.res){const [i,v]=s.fill.res;String(v).split('').reverse().forEach((c,k)=>res[i+k]=c)}if(s.fill?.car&&s.fill.car[1])car[s.fill.car[0]]=s.fill.car[1]});
  const s=steps[si],ad=String(a).split('').reverse(),rowOf=f=>[...Array(w)].map((_,k)=>f(w-1-k)).join('');
  return `<div class="col" style="--w:${w}" role="img" aria-label="${a} kali ${b} bersusun">
   <span></span>${rowOf(i=>`<span class="car ${s&&(s.cell==='car'?s.at===i:s.carHi===i)?'hi':''} ${car[i]!==''?'has':''}">${car[i]}</span>`)}
   <span></span>${rowOf(i=>`<span class="${s&&s.at===i&&s.cell!=='car'?'hi':''}">${ad[i]??''}</span>`)}
   <span class="op">${T}</span>${rowOf(i=>`<span class="${s&&i===0&&s.cell!=='car'&&s.carHi==null?'hi':''}">${i===0?b:''}</span>`)}
   <hr>
   <span></span>${rowOf(i=>`<span class="res ${s&&s.cell!=='car'&&(s.at===i||(s.fill?.res&&i>s.at&&i<s.at+String(s.fill.res[1]).length))?'now':''}">${res[i]}</span>`)}</div>`}

// angka untuk soal bersusun
function angka(j){let a,b,n=0;for(;;){n++;
  if(j==='tanpa'){a=ri(11,44);b=ri(2,4);if((a%10)*b<10&&Math.floor(a/10)*b<10&&a%10)return [a,b]}
  else if(j==='tanpa2'){a=ri(21,93);b=ri(2,6);if((a%10)*b<10&&a%10)return [a,b]}
  else if(j==='simpan1'){a=ri(12,29);b=ri(3,7);if((a%10)*b>9&&a*b<100)return [a,b]}
  else if(j==='simpan'){a=ri(23,99);b=ri(3,9);if((a%10)*b>9)return [a,b]}
  else if(j==='ratus'){a=ri(112,433);b=ri(2,3);if((a%10)*b<10&&(Math.floor(a/10)%10)*b<10&&a%10)return [a,b]}
  else {a=ri(113,489);b=ri(2,6);if((a%10)*b>9&&a*b<2000)return [a,b]}}}
