// Pembuat pesanan, cara bayar, dan bantuan berhitung.
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const jml=a=>a.reduce((s,x)=>s+x,0);
const PECAH=[100000,50000,20000,10000,5000,2000,1000,500];
const pecah=(n,maks=100000)=>{const r=[];for(const p of PECAH)while(p<=maks&&n>=p){r.push(p);n-=p}return r};
// Cara pembeli membayar. Hasilnya daftar uang, atau null kalau cara itu tidak cocok untuk jumlah ini.
function bayar(cara,total,maks){
  if(cara==='pas')return pecah(total);
  if(cara==='satu'){const a=PECAH.filter(p=>p>total&&p<=maks&&p>=1000).reverse();if(!a.length)return null;return [a[1]&&a[1]<=total*4&&Math.random()<.3?a[1]:a[0]]}
  if(cara==='gabung'){const L=[];for(let t=Math.floor(total/1000)*1000+1000;t<=Math.min(maks,total+20000);t+=1000){const u=pecah(t);if(u.length>1&&u.length<5&&t-u[u.length-1]<total)L.push(u)}return L.length?pick(L.slice(-4)):null}
  if(cara==='kurang'){const a=PECAH.filter(p=>p<total&&p>=1000);return a.length&&total-a[0]<=20000?[a[0]]:null}
  if(cara==='receh'){const r=total%5000;if(!r)return null;const a=PECAH.filter(p=>p<=maks&&p>=10000&&p-(total-r)>=5000).pop();return a?[a,...pecah(r)]:null}
  return null}
function pesanan(tk,h,cara){
  for(let n=0;n<600;n++){const jenis=shuffle(tk.brg).slice(0,h.k),it=jenis.map(id=>({id,n:ri(1,h.q)}));
    if(h.q>1&&n<300&&!it.some(x=>x.n>1))continue;
    const kotor=jml(it.map(x=>x.n*HG(x.id))),pot=h.pot?pick(kotor>20000?[2000,2500,5000]:[500,1000,1500]):0;if(pot&&kotor<pot*3)continue;
    const total=kotor-pot;if(total>h.m)continue;const u=bayar(cara,total,h.m);if(!u||jml(u)>h.m+5000)continue;
    if(cara!=='pas'&&jml(u)===total)continue;
    return {it,kotor,pot,total,uang:u,cara,kurang:cara==='kurang'?total-jml(u):0}}
  return null}
function buatHari(ti,hi){const tk=TOKO[ti],h=tk.hari[hi],c=h.c||4,cara=shuffle([...Array(c)].map((_,i)=>h.b[i%h.b.length]));const seen=new Set();
  return cara.map(k=>{let p,n=0;do p=pesanan(tk,h,k)||pesanan(tk,h,'satu');while(p&&seen.has(JSON.stringify(p.it))&&n++<20);seen.add(JSON.stringify(p.it));return p})}

// ---------- bantuan ----------
// Menghitung maju: dari harga ke uang pembeli lewat bilangan bulat terdekat.
function loncat(a,b){const L=[];let c=a;for(const u of [1000,10000]){const t=Math.ceil(c/u)*u;if(t>c&&t<b){L.push([c,t]);c=t}}if(c<b)L.push([c,b]);
  if(L.length===1&&b-a>2000){const t=Math.ceil((a+1)/5000)*5000;if(t<b)return [[a,t],[t,b]]}return L}
function garisMaju(a,b,isi){const L=loncat(a,b),T=[a,...L.map(x=>x[1])],w=Math.max(300,T.length*118),x=i=>46+i*(w-92)/(T.length-1);
  return `<svg class="garis" viewBox="0 0 ${w} 96" style="max-width:${w*1.15}px" role="img" aria-label="Garis bilangan dari ${rp(a)} ke ${rp(b)}"><path d="M20 62H${w-20}" stroke="#33425c" stroke-width="4" stroke-linecap="round"/>${L.map((l,i)=>{const m=(x(i)+x(i+1))/2;return `<path d="M${x(i)} 58Q${m} 8 ${x(i+1)} 58" fill="none" stroke="#1f8a5b" stroke-width="4"/><g font-weight="800" font-size="16" text-anchor="middle" fill="#13613d"><rect x="${m-35}" y="14" width="70" height="23" rx="8" fill="#d3f3de"/><text x="${m}" y="31">${isi?'+'+titik(l[1]-l[0]):'+ ?'}</text></g>`}).join('')}${T.map((t,i)=>`<circle cx="${x(i)}" cy="62" r="7" fill="${i===0?'#d8392f':i===T.length-1?'#2673e0':'#33425c'}"/><text x="${x(i)}" y="88" font-size="16" font-weight="800" text-anchor="middle" fill="#1c2b45">${titik(t)}</text>`).join('')}</svg>`}
function bantuKembali(total,b,akhir){const L=loncat(total,b).map(x=>x[1]-x[0]);
  return akhir?`${garisMaju(total,b,true)}<p>Jumlahkan semua lompatannya: ${L.map(titik).join(' + ')} = <b>${rp(b-total)}</b>. Ambil uang sebanyak itu.</p>`:`${garisMaju(total,b,false)}<p>Hitung maju dari harga ${rp(total)} sampai ${rp(b)}. Berapa saja lompatannya?</p>`}
function bantuKali(n,h,akhir){const r=Math.floor(h/1000)*1000,s=h-r;
  if(!akhir)return s&&r?`<p>Pecah harganya: ${titik(h)} = ${titik(r)} + ${s}. Kalikan ${n} satu per satu, lalu jumlahkan.</p>`:`<p>Hitung dulu ${n} × ${h/(h%1000?500:1000)}, lalu tambahkan nolnya. Atau jumlahkan ${titik(h)} sebanyak ${n} kali.</p>`;
  return s&&r?`<p>${n} × ${titik(r)} = ${titik(n*r)}<br>${n} × ${s} = ${titik(n*s)}<br>${titik(n*r)} + ${titik(n*s)} = <b>${titik(n*h)}</b></p>`:`<p>${Array(n).fill(titik(h)).join(' + ')} = <b>${titik(n*h)}</b></p>`}
function bantuJumlah(a,akhir){if(!akhir)return `<p>Jumlahkan ribuannya dulu, baru ratusannya.${a.some(x=>x%1000)?' Ingat, 500 + 500 = 1.000.':''}</p>`;
  let s=a[0];return `<p>${a.slice(1).map(x=>{const t=`${titik(s)} + ${titik(x)} = <b>${titik(s+x)}</b>`;s+=x;return t}).join('<br>')}</p>`}
function bantuUang(a,akhir){const b=[...a].sort((x,y)=>y-x);if(!akhir)return '<p>Mulai dari uang yang paling besar, lalu tambahkan yang lebih kecil satu per satu.</p>';let s=0;return `<p>${b.map(x=>titik(s+=x)).join(' → ')}<br>Jadi jumlahnya <b>${rp(s)}</b>.</p>`}
const bantuKurangi=(a,p,akhir)=>akhir?`<p>${titik(a)} − ${titik(p)} = <b>${titik(a-p)}</b></p>`:`<p>Potongan harga membuat belanjaan lebih murah. Kurangi ${titik(a)} dengan ${titik(p)}.</p>`;
// Pembeli menambah uang kecil: lunasi dulu ujung harganya, sisanya jadi bilangan bulat.
function bantuReceh(total,uang,akhir){const r=jml(uang)-uang[0],a=total-r,b=uang[0];return `<p>${rp(r)} melunasi ujung harganya: ${titik(total)} − ${titik(r)} = ${titik(a)}. Sekarang tinggal harga ${rp(a)} dengan uang ${rp(b)}.</p>${garisMaju(a,b,akhir)}${akhir?`<p>Jadi kembaliannya <b>${rp(b-a)}</b>.</p>`:''}`}
