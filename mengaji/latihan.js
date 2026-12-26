// Pembuat soal dan layar kuis.
const oH=(i,v)=>({h:ar(arab(i,v),'xl'),n:i+'.'+v});
const pengecoh=(i,n,kol)=>{const m=acak(MIRIP[i]),l=unik([...m.slice(0,2),...acak(kol||[...Array(28).keys()])]).filter(x=>x!==i);return l.slice(0,n)};
function susunOpsi(benar,lain){const o=acak([benar,...lain]);return {opsi:o,b:o.indexOf(benar)}}
const soal={
dengarHuruf(i,v=0,kol){const lain=pengecoh(i,3,kol).map(x=>oH(x,v));return {tanya:'Dengarkan. Huruf mana yang dibaca?',dengar:[sHuruf(i,v)],...susunOpsi(oH(i,v),lain),jelas:`Itu <b>${bunyi3(i,v)}</b>. Huruf ${H[i][1]}: ${H[i][5]}.`,kunci:'h'+i}},
suaraHuruf(i,v=0,kol){const o=x=>({s:[sHuruf(x,v)]});return {tanya:'Baca huruf ini, lalu cari suaranya.',tampil:ar(arab(i,v),'xxl'),...susunOpsi(o(i),pengecoh(i,2,kol).map(o)),jelas:`Huruf ${H[i][1]} dibaca <b>${bunyi3(i,v)}</b>. ${H[i][4]}`,sesudah:[sHuruf(i,v)],kunci:'h'+i}},
namaHuruf(i,kol){return {tanya:`Mana huruf <b>${H[i][1]}</b>?`,...susunOpsi({h:ar(H[i][0],'xl')},pengecoh(i,3,kol).map(x=>({h:ar(H[x][0],'xl')}))),jelas:`${H[i][1]}: ${H[i][5]}.`,sesudah:[sHuruf(i)],kunci:'h'+i}},
bacaHuruf(i,v=0,kol){const t=x=>({h:`<span class="latin">${bunyi3(x,v)}</span>`});return {tanya:'Huruf ini dibaca apa?',tampil:ar(arab(i,v),'xxl'),...susunOpsi(t(i),pengecoh(i,3,kol).map(t)),jelas:`Dibaca <b>${bunyi3(i,v)}</b>. ${H[i][4]}`,sesudah:[sHuruf(i,v)],kunci:'h'+i}},
harakat(i){const v=Math.random()*3|0;return {tanya:'Dengarkan. Harakat mana yang cocok?',dengar:[sHuruf(i,v)],...susunOpsi(oH(i,v),[0,1,2].filter(x=>x!==v).map(x=>oH(i,x))),jelas:`Itu <b>${bunyi3(i,v)}</b>, harakatnya ${NHAR[v]}.`,kunci:'v'+v}},
bacaHarakat(i){const v=Math.random()*3|0,t=x=>({h:`<span class="latin">${bunyi3(i,x)}</span>`});return {tanya:'Baca huruf ini.',tampil:ar(arab(i,v),'xxl'),...susunOpsi(t(v),[0,1,2].filter(x=>x!==v).map(t)),jelas:`${NHAR[v][0].toUpperCase()+NHAR[v].slice(1)} berbunyi <b>${VOK[v]}</b>, jadi dibaca <b>${bunyi3(i,v)}</b>.`,sesudah:[sHuruf(i,v)],kunci:'v'+v}},
bentuk(i){const f=PUTUS.includes(i)?['\u200d'+H[i][0]]:[H[i][0]+'\u200d','\u200d'+H[i][0]+'\u200d','\u200d'+H[i][0]];return {tanya:'Ini bentuk sambung dari huruf apa?',tampil:ar(satu(f),'xxl'),...susunOpsi({h:ar(H[i][0],'xl')},pengecoh(i,3).map(x=>({h:ar(H[x][0],'xl')}))),jelas:`Ini huruf ${H[i][1]}: ${H[i][5]}.`,sesudah:[sHuruf(i)],kunci:'h'+i}},
dengarKata(w,kol){return {tanya:'Dengarkan. Kata mana yang dibaca?',dengar:[w[1]],...susunOpsi({h:ar(w[0],'l')},acak(kol.filter(x=>x[0]!==w[0])).slice(0,2).map(x=>({h:ar(x[0],'l')}))),jelas:'Dengarkan lagi, lalu cocokkan huruf pertamanya.'}},
suaraKata(w,kol){return {tanya:'Baca kata ini, lalu cari suaranya.',tampil:ar(w[0],'xxl'),...susunOpsi({s:[w[1]]},acak(kol.filter(x=>x[0]!==w[0])).slice(0,2).map(x=>({s:[x[1]]}))),jelas:'Baca pelan-pelan dari kanan, satu huruf demi satu huruf.',sesudah:[w[1]]}},
susun(w){return {k:'susun',tanya:'Dengarkan, lalu susun hurufnya dari kanan.',dengar:[w[1]],ubin:[...w[0].normalize('NFC')].reduce((l,c)=>{if(HRF.test(c))l.push(c);else l[l.length-1]+=c;return l},[]),kata:w[0],jelas:'Huruf pertama ada di paling kanan.'}},
ciri(p,lain){const w=satu(KATA[p.k]);return {tanya:`Kata mana yang <b>${p.ciri}</b>?`,...susunOpsi({h:ar(w[0],'l')},acak(lain.filter(x=>!p.cek.test(x[0]))).slice(0,2).map(x=>({h:ar(x[0],'l')}))),jelas:p.isi,sesudah:[w[1]]}},
hukumApa(hk,kol){const c=cthHukum(hk),lain=acak(kol.filter(x=>x!==hk)).slice(0,3);return {tanya:'Bacaan yang berwarna ini hukumnya apa?',tampil:c.h,dengar:c.s,diam:true,...susunOpsi({h:HK[hk].n,t:1},lain.map(x=>({h:HK[x].n,t:1}))),jelas:`${HK[hk].n}. ${HK[hk].saat.toLowerCase().replace(/^./,x=>x.toUpperCase())}. ${HK[hk].cara}`,kunci:hk}},
caraBaca(hk,kol){const c=cthHukum(hk),cara=unik(kol.map(x=>HK[x].cara)).filter(x=>x!==HK[hk].cara);return {tanya:`Ini <b>${HK[hk].n}</b>. Bagaimana membacanya?`,tampil:c.h,...susunOpsi({h:HK[hk].cara,t:1},acak(cara).slice(0,2).map(x=>({h:x,t:1}))),jelas:HK[hk].cara+' '+HK[hk].tip,sesudah:c.s,kunci:hk}},
hurufHukum(hk){const l=HK[hk].huruf.split(' '),b=satu(l),lain=acak(H.map(x=>x[0]).filter(x=>!l.includes(x)&&x!=='ا')).slice(0,3);return {tanya:`Mana yang termasuk huruf <b>${HK[hk].n}</b>?`,...susunOpsi({h:ar(b,'xl')},lain.map(x=>({h:ar(x,'xl')}))),jelas:`Huruf ${HK[hk].n}: ${ar(l.join(' '))}`,kunci:hk}},
ketuk(hk,k){return {k:'ketuk',tanya:`Ketuk kata yang mengandung <b>${HK[hk].n}</b>.`,ayat:k,hk,dengar:[sAyat(k)],diam:true,jelas:`Cari: ${HK[hk].saat.toLowerCase()}. ${HK[hk].huruf?ar(HK[hk].huruf):''}`,kunci:hk}},
waqaf(i,balik){const w=WAQAF[i],lain=acak(WAQAF.filter(x=>x!==w));const t=x=>ar('ـ'+x[0],'xl');return balik?{tanya:`Tanda mana yang artinya: <b>${w[2]}</b>`,...susunOpsi({h:t(w)},lain.slice(0,3).map(x=>({h:t(x)}))),jelas:`Namanya ${w[1]}.`,kunci:'waqaf'}:{tanya:'Apa arti tanda waqaf ini?',tampil:ar('ـ'+w[0],'xxl'),...susunOpsi({h:w[2],t:1},lain.slice(0,2).map(x=>({h:x[2],t:1}))),jelas:`${w[1]}: ${w[2]}`,kunci:'waqaf'}}};
// contoh sebuah hukum: kata pendek bila ada, atau satu ayat
function cthHukum(hk){const l=[];for(const p of PEL)if(p.hk&&p.hk.includes(hk)&&p.k)for(const w of KATA[p.k])l.push({h:ar(warna(w[0],span(w[3],[hk])),'xxl'),s:[w[1]]});
  for(const k of CARI){const r=AYAT[k][1].filter(q=>q[0]===hk&&!q[3]);if(r.length)l.push({h:ar(warna(AYAT[k][0],[[r[0][1],r[0][2]]]),'ayat'),s:[sAyat(k)]})}return satu(l)}
const ayatHukum=hk=>CARI.filter(k=>{const r=AYAT[k][1].filter(q=>q[0]===hk);return r.length&&r.every(q=>!q[3])});
const NUN=['izhar','bighunnah','bilaghunnah','iqlab','ikhfa'],MIM=['ikhfa_syafawi','mimi','izhar_syafawi'];
const kolHukum=hk=>NUN.includes(hk)?NUN:MIM.includes(hk)?MIM:['qamariyah','syamsiyah','qalqalah','ghunnah'];
const KATA1=[1,2,3,4].flatMap(n=>KATA['sambung'+n]),KATA2=[1,2,3,4].flatMap(n=>KATA['harakat'+n]);
function buatSoal(p){const q=[];
  if(p.j==='huruf'){const g=acak([...p.h,...p.h,...p.h]);const f=['dengarHuruf','bacaHuruf','suaraHuruf','namaHuruf','dengarHuruf','suaraHuruf','bacaHuruf','dengarHuruf'];f.forEach((n,i)=>q.push(n==='namaHuruf'||n==='x'?soal.namaHuruf(g[i]):soal[n](g[i],0)))}
  else if(p.j==='sambung'){const h=acak(p.h),w=acak(KATA[p.k]);q.push(soal.bentuk(h[0]),soal.bentuk(h[1]),soal.dengarKata(w[0],KATA1),soal.susun(w[1]),soal.bentuk(h[2]),soal.suaraKata(w[2],KATA1),soal.susun(w[3]),soal.dengarKata(w[4],KATA1))}
  else if(p.j==='harakat'){const h=acak([...p.h,...p.h]),w=acak(KATA[p.k]);q.push(soal.harakat(h[0]),soal.bacaHarakat(h[1]),soal.dengarHuruf(h[2],1+(Math.random()*2|0),p.h),soal.harakat(h[3]),soal.susun(w[0]),soal.dengarKata(w[1],KATA2),soal.suaraKata(w[2],KATA2),soal.bacaHarakat(h[4]))}
  else if(p.j==='kata'){const w=acak(KATA[p.k]),L=[...KATA1,...KATA2];q.push(soal.ciri(p,L),soal.dengarKata(w[0],KATA[p.k]),soal.suaraKata(w[1],KATA[p.k]),soal.ciri(p,L),soal.susun(w[2]),soal.dengarKata(w[3],KATA[p.k]),soal.suaraKata(w[4],KATA[p.k]),soal.dengarKata(w[5],KATA[p.k]))}
  else if(p.j==='waqaf'){acak([0,1,2,3,4,5]).forEach((i,n)=>q.push(soal.waqaf(i,n%2)));q.push(soal.waqaf(satu([0,1]),1),soal.waqaf(satu([2,3,4]),0))}
  else{const hs=p.hk,a=i=>hs[i%hs.length],ay=acak(hs.flatMap(h=>ayatHukum(h).map(k=>[h,k])));
    q.push(soal.caraBaca(a(0),kolHukum(a(0))),soal.hukumApa(a(1),kolHukum(a(1))));if(HK[a(0)].huruf)q.push(soal.hurufHukum(a(0)));
    ay.slice(0,2).forEach(x=>q.push(soal.ketuk(...x)));q.push(soal.hukumApa(a(2),kolHukum(a(2))));if(HK[a(1)].huruf)q.push(soal.hurufHukum(a(1)));q.push(ay[2]?soal.ketuk(...ay[2]):soal.caraBaca(a(2),kolHukum(a(2))));
    while(q.length<8)q.push(soal.hukumApa(satu(hs),kolHukum(hs[0])))}
  return q}
function potongKata(t){const l=[];const re=/\S+/g;let m;while(m=re.exec(t)){if(/[\u0621-\u063a\u0641-\u064a]/.test(m[0])||!l.length)l.push([m.index,m.index+m[0].length]);else l[l.length-1][1]=m.index+m[0].length}return l}

// Menjalankan daftar soal. selesai(benar, jumlah) dipanggil di akhir.
function kuis(q,selesai){let n=0,betul=0;
  const tampil=()=>{const s=q[n];let salah=0;
    const depan=s.tampil?`<div class="tampil">${s.tampil}</div>`:'';
    const putar=s.dengar?`<button class="btn dengar ${s.diam?'':'besar'}" data-s="${s.dengar}">${ik('suara')}${s.diam?'Dengar':'Dengar lagi'}</button>`:'';
    let isi;
    if(s.k==='susun')isi=`<div class="jejak" dir="rtl">${s.ubin.map(()=>'<i></i>').join('')}</div><div class="ubin">${acak(s.ubin.map((u,i)=>i)).map(i=>`<button class="ub" data-u="${i}">${ar(s.ubin[i],'l')}</button>`).join('')}</div>`;
    else if(s.k==='ketuk'){const t=AYAT[s.ayat][0];isi=`<div class="ayat ketuk" lang="ar" dir="rtl">${potongKata(t).map(([a,b])=>`<button data-a="${a}" data-b="${b}">${t.slice(a,b)}</button>`).join(' ')}</div><p class="sumber">${sumber(s.ayat)}</p>`}
    else isi=`<div class="opsi ${s.opsi[0].t?'teks':s.opsi[0].s?'suara':''} n${s.opsi.length}">${s.opsi.map((o,i)=>o.s?`<div class="op" data-i="${i}"><button class="btn putar" data-s="${o.s}" aria-label="Dengar suara ${i+1}">${ik('suara')}<b>${i+1}</b></button><button class="btn pilih">Pilih ini</button></div>`:`<button class="op" data-i="${i}">${o.h}</button>`).join('')}</div>`;
    layar(`<div class="maju" role="progressbar" aria-valuemin="0" aria-valuemax="${q.length}" aria-valuenow="${n}">${q.map((_,i)=>`<i class="${i<n?'ok':i===n?'kini':''}"></i>`).join('')}</div><section class="soal"><h2>${s.tanya}</h2>${depan}${putar}${isi}<div class="ket" aria-live="polite"></div></section>`,'kuis');
    const ket=$('.ket');if(s.dengar&&!s.diam)bunyi(s.dengar);if(s.opsi)siapkan(s.opsi.flatMap(o=>o.s||[]));
    const kelar=ok=>{if(!salah){betul++;hitung('benar',1)}sulit(s.kunci,salah>0);
      ket.className='ket '+(ok?'ok':'lihat');ket.innerHTML=`<div><strong>${ok?satu(['Benar!','Tepat!','Bagus!','Pintar!']):'Ini jawabannya.'}</strong> <span>${s.k==='susun'?'':s.jelas}</span></div><button class="btn utama lanjut">${n+1<q.length?'Lanjut':'Selesai'}${ik('kanan')}</button>`;
      if(ok)nada('benar');const l=s.sesudah||s.dengar;if(l)setTimeout(()=>{if($('.lanjut'))bunyi(l)},ok?420:100);
      $('.lanjut').onclick=()=>{diam();n++;n<q.length?tampil():selesai(betul,q.length)};$('.lanjut').focus({preventScroll:true});$('.lanjut').scrollIntoView({block:'nearest',behavior:'smooth'})};
    const keliru=()=>{salah++;nada('salah');ket.className='ket no';ket.innerHTML=`<div><strong>Belum tepat.</strong> <span>${s.jelas}</span></div>`};
    if(s.k==='susun'){let i=0;$$('.ub').forEach(b=>b.onclick=()=>{const u=s.ubin[+b.dataset.u];if(u===s.ubin[i]){const x=$$('.jejak i')[i];x.innerHTML=ar(u,'l');x.className='isi';b.disabled=true;b.classList.add('habis');ket.innerHTML='';ket.className='ket';i++;
        if(i===s.ubin.length){$('.jejak').outerHTML=`<div class="tampil">${ar(s.kata,'xxl')}</div>`;$('.ubin').remove();kelar(true)}}else{keliru();b.classList.add('goyang');setTimeout(()=>b.classList.remove('goyang'),400)}})}
    else if(s.k==='ketuk'){const r=AYAT[s.ayat][1].filter(x=>x[0]===s.hk),t=AYAT[s.ayat][0],kena=b=>r.some(x=>x[1]<+b.dataset.b&&x[2]>+b.dataset.a);let usai=false;
      const beres=ok=>{usai=true;$('.ketuk').innerHTML=warna(t,span(AYAT[s.ayat][1],[s.hk]));kelar(ok)};
      $$('.ketuk button').forEach(b=>b.onclick=()=>{if(usai)return;if(kena(b)){hitung('cari',1);beres(true)}else{b.classList.add('x');keliru();if(salah>=2)beres(false)}})}
    else{const usai=ok=>{$$('.op').forEach((x,i)=>{x.classList.toggle('betul',i===s.b);x.classList.toggle('pudar',i!==s.b);$$('button',x).concat(x.matches('button')?[x]:[]).forEach(y=>{if(!y.dataset.s)y.disabled=true})});kelar(ok)};
      $$('.op').forEach(x=>{const t=x.matches('button')?x:$('.pilih',x);t.onclick=()=>{const i=+x.dataset.i;if(i===s.b)usai(true);else{x.classList.add('x');t.disabled=true;keliru();if(salah>=2)usai(false)}}})}};
  tampil()}
