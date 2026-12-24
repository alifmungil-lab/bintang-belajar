// Pembuat tugas Ukur, Denah, dan Rangka. Tidak menyentuh layar; semua fungsi menerima R (pengacak) sehingga bisa diuji.
const rn=(R,a,b)=>a+Math.floor(R()*(b-a+1)),pl=(R,a)=>a[Math.floor(R()*a.length)];
const kocok=(R,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rb=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const pcm=n=>{const m=Math.floor(n/100),c=n%100;return m?`${m} m${c?` ${c} cm`:''}`:`${c} cm`};
const pkm=n=>{const k=Math.floor(n/1000),m=n%1000;return k?`${k} km${m?` ${m} m`:''}`:`${m} m`};
const cm=n=>rb(n)+' cm',mt=n=>rb(n)+' m';
// 4 pilihan berbeda; pengecoh ditulis sebagai bilangan yang lebih dari 0
function opsi(R,benar,kecoh,f){const s=[benar];for(const k of kecoh)if(k>0&&!s.some(x=>f(x)===f(k))&&s.length<4)s.push(k);let i=1;while(s.length<4){const k=benar+i*(benar%10?1:benar%100?10:100);if(!s.some(x=>f(x)===f(k)))s.push(k);i++}return kocok(R,s).map(n=>({t:f(n),ok:n===benar}))}

const SATUAN=[['Panjang pensil baru','18','cm','✏️'],['Tinggi pintu rumah','2','m','🚪'],['Tebal uang logam','2','mm','🪙'],['Panjang bus kota','12','m','🚌'],['Tebal buku gambar','4','mm','📕'],['Tinggi meja belajar','70','cm','📚'],['Panjang seekor semut','5','mm','🐜'],['Tinggi anak kelas 3','130','cm','🧒'],['Panjang tempat tidur','2','m','🛏️'],['Lebar penghapus','2','cm','🧽'],['Tinggi tiang bendera sekolah','7','m','🚩'],['Panjang sendok makan','20','cm','🥄']];
const SATUAN2=[['Jarak Jakarta ke Bandung','150','km','🚄'],['Jauhnya jalan kaki selama satu jam','4','km','🚶'],['Panjang lapangan sepak bola','100','m','⚽'],['Tinggi Monas','132','m','🗼'],['Panjang Jembatan Suramadu','5','km','🌉'],['Tinggi gedung lima lantai','20','m','🏢'],['Panjang paku','5','cm','🔩'],['Panjang gerbong kereta','20','m','🚃'],['Jarak Jakarta ke Surabaya','780','km','✈️'],['Lebar jalan kampung','4','m','🛵']];

const UKUR={
 penggaris(R,d){const L=rn(R,5,13),a=d?rn(R,2,5):0,ak=a+L;return {k:'pilih',j:'baca',a,L,t:'Berapa panjang papan ini?',o:opsi(R,L,a?[ak,L+1,L-1]:[L+1,L-1,L+2],cm),h:a?`Papan mulai dari angka ${a}, bukan dari 0. Hitung dari ${a} sampai ${ak}, atau kurangkan ${ak} − ${a}.`:'Papan mulai dari angka 0. Lihat angka di ujung kanannya.'}},
 potong(R,d){if(d===0){const x=rn(R,4,17);return {k:'potong',maks:20,lang:1,x,f:cm,t:`Potong papan sepanjang <b>${x} cm</b>.`,h:`Geser gergaji sampai tepat di angka ${x}.`}}
  let x;do x=rn(R,6,28)*10;while(x%100===0);const s=d>1&&R()<.6;return {k:'potong',maks:300,lang:10,x,f:pcm,t:`Potong balok sepanjang <b>${s?cm(x):pcm(x)}</b>.`,h:s?`${cm(x)} sama dengan ${pcm(x)}. Satu garis kecil adalah 10 cm.`:`Cari ${Math.floor(x/100)?Math.floor(x/100)+' m dulu, lalu tambah '+x%100/10+' garis kecil':x/10+' garis kecil dari 0'}. Satu garis kecil adalah 10 cm.`}},
 sambung(R,d){const u=d?10:1,n=d>4?3:2;let T,p;do{T=d?rn(R,15,29)*10:rn(R,14,24);p=[];let s=T;for(let i=0;i<n-1;i++){const x=rn(R,d?3:3,Math.floor(s/u)-(n-1-i)*3)*u;p.push(x);s-=x}p.push(s)}while(new Set(p).size<n||p.some(x=>x<3*u));
  const l=p.slice();let q=0;while(l.length<n+3&&q++<200){const x=rn(R,3,Math.floor(T/u)-2)*u;if(!l.includes(x)&&x<T)l.push(x)}
  return {k:'sambung',T,l:kocok(R,l).map((x,i)=>({x,f:d>1&&i%2&&x>100?cm(x):d?pcm(x):cm(x)})),kunci:p,f:d?pcm:cm,t:`Sambung beberapa papan sampai panjangnya tepat <b>${d?pcm(T):cm(T)}</b>.`,h:`Pilih satu papan, lalu hitung kurangnya. Misalnya, ${(d?pcm:cm)(p[0])} masih kurang ${(d?pcm:cm)(T-p[0])}.`}},
 satuan(R,d){const [n,a,s,e]=pl(R,d>2?SATUAN2:SATUAN),u=d>2?['cm','m','km']:['mm','cm','m'];return {k:'pilih',j:'emoji',e,t:`${n} kira-kira <b>${a} …</b>`,o:u.map(x=>({t:`${a} ${x}`,ok:x===s})),h:{mm:'1 mm sangat pendek, kira-kira setebal kartu.',cm:'1 cm kira-kira selebar jari kelingkingmu.',m:'1 m kira-kira satu langkah besar orang dewasa.',km:'1 km sama dengan 1.000 m. Satuan ini dipakai untuk perjalanan jauh.'}[s]}},
 ubah(R,d){if(d<4){const m=rn(R,1,4),c=rn(R,1,19)*5,n=m*100+c;return R()<.5?{k:'pilih',j:'ubah',a:pcm(n),b:'… cm',t:`${pcm(n)} sama dengan berapa cm?`,o:opsi(R,n,[m*1000+c,m*10+c,n+100,(m+1)*100],cm),h:`1 m = 100 cm, jadi ${m} m = ${m*100} cm. Tambahkan ${c} cm.`}:{k:'pilih',j:'ubah',a:cm(n),b:'… m … cm',t:`${cm(n)} sama dengan berapa m dan cm?`,o:opsi(R,n,[(m+1)*100+c,m*100+(c>10?Math.floor(c/10):c*10%100),c*100%900+m],pcm),h:`Ambil ratusannya dulu. ${m*100} cm = ${m} m, sisanya ${c} cm.`}}
  const k=rn(R,1,4),c=rn(R,1,19)*50,n=k*1000+c;return R()<.5?{k:'pilih',j:'ubah',a:pkm(n),b:'… m',t:`${pkm(n)} sama dengan berapa meter?`,o:opsi(R,n,[k*100+c,k*10000+c,n+1000],mt),h:`1 km = 1.000 m, jadi ${k} km = ${k}.000 m. Tambahkan ${c} m.`}:{k:'pilih',j:'ubah',a:mt(n),b:'… km … m',t:`${mt(n)} sama dengan berapa km dan m?`,o:opsi(R,n,[(k+1)*1000+c,k*1000+c/10,c<100?n+50:k*1000+c%100+5],pkm),h:`Ambil ribuannya dulu. ${k}.000 m = ${k} km, sisanya ${c} m.`}},
 urut(R,d){const jauh=d>3,u=jauh?50:5,f1=jauh?pkm:pcm,f2_=jauh?mt:cm,b=jauh?1000:100;let a;do{const m=rn(R,1,3)*b;a=[m+rn(R,1,8)*u,m+rn(R,9,19)*u,m-rn(R,1,8)*u,m+b+rn(R,1,6)*u]}while(new Set(a).size<4);
  const s=kocok(R,a);return {k:'urut',l:s.map((x,i)=>({x,f:i%2?f1(x):f2_(x)})),t:`Ketuk ${jauh?'jalan':'papan'} dari yang <b>terpendek</b> sampai terpanjang.`,h:`Samakan satuannya dulu: 1 ${jauh?'km = 1.000 m':'m = 100 cm'}.`}},
 rute(R,d){const u=50;let a,b,c,e;do{a=rn(R,6,24)*u;b=rn(R,6,24)*u;c=rn(R,6,24)*u;e=rn(R,6,24)*u}while(Math.abs(a+b-c-e)<100||a+b<1050||(d<4&&(a+b>1900||c+e>1900)));
  const p=a+b,q=c+e,jk=Math.floor(Math.min(p,q)*(.72+R()*.1)/u)*u,r={k:'pilih',j:'rute',a,b,c,e,jk},m=d>4?rn(R,0,2):rn(R,0,1);
  if(m===0){const x=R()<.5,z=x?p:q,[s,t]=x?[a,b]:[c,e];return {...r,sorot:x?1:2,t:`Berapa <b>panjang jalan</b> dari Gudang ke Proyek lewat ${x?'jalan merah':'jalan biru'}?`,o:opsi(R,z,[jk,z-1000,z+100,z-100],pkm),h:`Jumlahkan ${mt(s)} + ${mt(t)}. Kalau hasilnya 1.000 m atau lebih, tulis sebagai km.`}}
  if(m===1)return {...r,t:'Truk ingin lewat jalan yang <b>lebih pendek</b>. Lewat mana?',o:[{t:'Jalan merah',ok:p<q},{t:'Jalan biru',ok:q<p}],h:`Hitung dulu dua-duanya. Merah: ${mt(a)} + ${mt(b)}. Biru: ${mt(c)} + ${mt(e)}.`};
  const x=p-jk;return {...r,sorot:1,t:`Garis putus-putus adalah <b>jarak</b>. Berapa selisih jarak dan panjang jalan merah?`,o:opsi(R,x,[x+100,x-50,x+200],mt),h:`Panjang jalan merah ${mt(p)}. Jaraknya ${mt(jk)}. Kurangkan keduanya.`}}
};
const JADWAL=[['penggaris','potong','sambung'],['penggaris','satuan','potong'],['ubah','sambung','potong'],['urut','satuan','rute','ubah'],['ubah','rute','urut'],['rute','sambung','urut','satuan','ubah']];
function tigaUkur(R,d){return (d<3?JADWAL[d]:kocok(R,JADWAL[d]).slice(0,3)).map(k=>UKUR[k](R,d))}

// ---------- denah ----------
const RUANG=[['🛋️','Ruang tamu'],['🍳','Dapur'],['🛏️','Kamar tidur'],['🚿','Kamar mandi'],['🍽️','Ruang makan'],['📚','Ruang belajar'],['🚗','Garasi'],['🌷','Taman'],['📦','Gudang']];
const TEMPAT=[['🏫','Sekolah'],['🏥','Rumah sakit'],['🛒','Pasar'],['🕌','Masjid'],['🏠','Rumah Tika'],['🚉','Stasiun'],['🏪','Warung'],['🏢','Kantor'],['⚽','Lapangan'],['🚒','Pos pemadam'],['📚','Perpustakaan'],['🥖','Toko roti']];
const ALAM=[['🏞️','Sungai'],['⛰️','Gunung'],['🌳','Hutan'],['🏝️','Pantai']];
const ARAH=(m)=>m?[['utara',0,-1],['timur',1,0],['selatan',0,1],['barat',-1,0]]:[['atas',0,-1],['kanan',1,0],['bawah',0,1],['kiri',-1,0]];
const permut=a=>a.length<2?[a]:a.flatMap((x,i)=>permut([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
// susun denah: satu benda tetap, sisanya ditentukan petunjuk yang hanya punya satu jawaban
function denahSusun(R,d){const mata=d>0,W=d>2?3:3,H=d>2?3:2,N=W*H,kota=d>1,isi=kota?[...kocok(R,TEMPAT).slice(0,d>2?5:5),pl(R,ALAM)]:kocok(R,RUANG).slice(0,6);
 const pos=kocok(R,[...Array(N).keys()]).slice(0,isi.length),A=ARAH(mata),nm=i=>isi[i][1],tetap=0;
 const sebelah=[],baris=[];isi.forEach((_,i)=>isi.forEach((_,j)=>{if(i===j)return;A.forEach(([n,x,y])=>{const f=p=>p[i]%W===p[j]%W+x&&Math.floor(p[i]/W)===Math.floor(p[j]/W)+y;if(f(pos))sebelah.push({t:`${nm(i)} tepat di sebelah ${n} ${nm(j).toLowerCase().replace('tika','Tika')}.`,f,i,j})})}));
 isi.forEach((_,i)=>{if(i===tetap)return;const x=pos[i]%W,y=Math.floor(pos[i]/W);if(x===0||x===W-1)baris.push({t:`${nm(i)} di kolom paling ${mata?(x?'timur':'barat'):(x?'kanan':'kiri')}.`,f:p=>p[i]%W===x});if(y===0||y===H-1)baris.push({t:`${nm(i)} di baris paling ${mata?(y?'selatan':'utara'):(y?'bawah':'atas')}.`,f:p=>Math.floor(p[i]/W)===y})});
 if(W*H>7)isi.forEach((_,i)=>{if(i!==tetap&&pos[i]%W===1)baris.push({t:`${nm(i)} di kolom tengah.`,f:p=>p[i]%W===1})});
 const sel=[...Array(N).keys()].filter(c=>c!==pos[tetap]),gerak=isi.map((_,i)=>i).slice(1);let kand=[];const susun=(k,p,s)=>{if(k===gerak.length){kand.push(p);return}for(const c of s)susun(k+1,[...p,c],s.filter(x=>x!==c))};susun(0,[pos[tetap]],sel);
 const pet=[];for(const c of [...kocok(R,sebelah),...kocok(R,baris)]){const s=kand.filter(c.f);if(s.length<kand.length){pet.push(c);kand=s;if(s.length===1)break}}
 if(kand.length!==1)return denahSusun(R,d);
 // buang petunjuk yang tidak perlu
 return {k:'susun',W,H,mata,kota,isi,pos,tetap,pet}}
// baca denah: tiga pertanyaan pada peta
function denahBaca(R,d){const mata=d>0,kota=d>1,W=d>1?5:3,H=d>1?4:3,A=ARAH(mata),n=kota?11:8,isi=kota?[...kocok(R,TEMPAT).slice(0,8),...kocok(R,ALAM).slice(0,3)]:kocok(R,RUANG).slice(0,8);
 const sel=Array(W*H).fill(-1);kocok(R,[...sel.keys()]).slice(0,n).forEach((c,i)=>sel[c]=i);const pos=isi.map((_,i)=>sel.indexOf(i)),kt=i=>isi[i][1],kc=i=>kt(i).toLowerCase().replace('tika','Tika'),q=[];
 const ttg=[];pos.forEach((c,i)=>A.forEach(([nm,x,y])=>{const X=c%W+x,Y=Math.floor(c/W)+y;if(X>=0&&Y>=0&&X<W&&Y<H&&sel[Y*W+X]>=0)ttg.push({t:`Apa yang ada tepat di sebelah <b>${nm}</b> ${kc(i)}?`,ok:[Y*W+X],dari:c,h:`Cari ${kc(i)} dulu, lalu geser satu kotak ke ${nm}.`})}));
 q.push(...kocok(R,ttg).slice(0,kota?1:2));
 const jl=[];pos.forEach((c,i)=>pos.forEach((e,j)=>{const x=e%W-c%W,y=Math.floor(e/W)-Math.floor(c/W);if(i!==j&&x&&y&&Math.abs(x)+Math.abs(y)>=3){const ax=x>0?A[1][0]:A[3][0],ay=y>0?A[2][0]:A[0][0];jl.push({t:`Dari ${kc(i)}, berjalan <b>${Math.abs(x)} kotak ke ${ax}</b>, lalu <b>${Math.abs(y)} kotak ke ${ay}</b>. Kamu sampai di mana?`,ok:[e],dari:c,h:`Letakkan jari di ${kc(i)}, lalu geser satu kotak demi satu kotak.`})}}));
 if(jl.length)q.push(pl(R,jl));else q.push(kocok(R,ttg)[2]);
 if(kota){const al=R()<.6;q.push({t:`Ketuk semua kenampakan <b>${al?'alam':'buatan'}</b>${al?'':' yang ada di baris '+(mata?'paling utara':'atas')}.`,ok:pos.filter((c,i)=>al?i>=8:i<8&&c<W),h:al?'Kenampakan alam sudah ada tanpa dibuat manusia.':'Kenampakan buatan dibangun oleh manusia.',banyak:true});if(!q[2].ok.length)return denahBaca(R,d)}
 return {k:'baca',W,H,mata,kota,isi,sel,q}}

// ---------- rangka (papan paku) ----------
// kisi persegi: panjang² = x²+y²; kisi segitiga (iso): x²+xy+y²
const kuadrat=(a,b,iso)=>{const x=b[0]-a[0],y=b[1]-a[1];return x*x+y*y+(iso?x*y:0)};
function periksa(k,ti,iso){const n=ti.length,L=(a,b)=>kuadrat(a,b,iso),luas=t=>t.reduce((s,p,i)=>{const q=t[(i+1)%t.length];return s+p[0]*q[1]-q[0]*p[1]},0);
 if(n===3){const s=[L(ti[0],ti[1]),L(ti[1],ti[2]),L(ti[2],ti[0])],u=s.slice().sort((a,b)=>a-b);if(!luas(ti))return {ok:false,m:'Tiga paku itu masih segaris. Pilih paku yang membentuk segitiga.',s};
  const sm=new Set(s).size,sk=u[0]+u[1]===u[2],r={s,sk:sk?[2,0,1].find(i=>s[(i+1)%3]===u[2]):-1};
  const uji={sisi:[sm===1,'Ketiga sisinya belum sama panjang.'],kaki:[sm<3,'Belum ada dua sisi yang sama panjang.'],siku:[sk,'Belum ada sudut siku-siku. Bayangkan sudut buku yang pas di sana.'],sikukaki:[sk&&sm===2,sk?'Sudah ada sudut siku-siku. Sekarang buat dua sisinya sama panjang.':sm<3?'Dua sisinya sudah sama panjang. Sekarang buat sudut siku-sikunya.':'Belum siku-siku dan belum ada dua sisi yang sama.'],beda:[sm===3,'Masih ada sisi yang sama panjang. Buat ketiganya berbeda.']}[k];
  return {ok:uji[0],m:uji[1],...r}}
 // segi empat: urutkan mengelilingi titik tengah supaya tidak menyilang
 const c=ti.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]),t=ti.slice().sort((a,b)=>Math.atan2(a[1]-c[1],a[0]-c[0])-Math.atan2(b[1]-c[1],b[0]-c[0]));
 const s=t.map((p,i)=>L(p,t[(i+1)%4])),dg=[L(t[0],t[2]),L(t[1],t[3])];
 if([0,1,2,3].some(i=>!luas([t[i],t[(i+1)%4],t[(i+2)%4]])))return {ok:false,m:'Ada tiga paku yang segaris. Pilih empat paku yang menjadi sudut.',s,t};
 const jj=s[0]===s[2]&&s[1]===s[3]&&t[0][0]+t[2][0]===t[1][0]+t[3][0]&&t[0][1]+t[2][1]===t[1][1]+t[3][1],sm=new Set(s).size===1,sk=jj&&dg[0]===dg[1],mr=t.every((p,i)=>{const q=t[(i+1)%4];return p[0]!==q[0]&&p[1]!==q[1]});
 const u={persegi:[sm&&sk,sm?'Semua sisinya sama, tetapi sudutnya belum siku-siku.':'Keempat sisinya belum sama panjang.'],panjang:[sk,jj?'Sisinya sudah berhadapan, tetapi sudutnya belum siku-siku.':'Sisi yang berhadapan belum sama panjang.'],miring:[sm&&sk&&mr,sm&&sk?'Itu sudah persegi. Sekarang buat yang berdiri miring.':'Keempat sisinya belum sama panjang dan siku-siku.'],jajar:[jj&&!sk,jj?'Itu persegi panjang. Miringkan sisinya.':'Sisi yang berhadapan belum sejajar dan sama panjang.'],ketupat:[jj&&sm&&!sk,sm?'Itu persegi. Buat satu diagonalnya lebih panjang.':'Keempat sisinya belum sama panjang.']}[k];
 return {ok:u[0],m:u[1],s,t}}
const RANGKA={
 persegi:{n:4,t:'Buat <b>persegi</b>',h:'Hitung jarak paku ke samping dan ke bawah. Banyaknya harus sama.',c:[[2,1],[5,1],[5,4],[2,4]]},
 panjang:{n:4,t:'Buat <b>persegi panjang</b>',h:'Sisi atas sama dengan sisi bawah. Sisi kiri sama dengan sisi kanan.',c:[[1,1],[6,1],[6,4],[1,4]]},
 sisi:{n:3,iso:1,t:'Buat <b>segitiga sama sisi</b>',h:'Ketiga sisinya melewati jumlah jarak paku yang sama.',c:[[1,4],[4,4],[4,1]]},
 kaki3:{k:'kaki',n:3,iso:1,t:'Buat <b>segitiga sama kaki</b>',h:'Buat dua sisi yang sama panjang dari satu paku puncak.',c:[[2,4],[4,4],[4,2]]},
 kaki:{n:3,t:'Buat <b>segitiga sama kaki</b>',h:'Taruh puncaknya tepat di atas tengah alas.',c:[[1,5],[5,5],[3,1]]},
 siku:{n:3,t:'Buat <b>segitiga siku-siku</b>',h:'Mulai dari satu paku, tarik satu sisi lurus ke atas dan satu sisi lurus ke samping.',c:[[2,1],[2,5],[5,5]]},
 sikukaki:{n:3,t:'Buat segitiga <b>siku-siku yang sama kaki</b>',h:'Dari satu paku, ke atas dan ke samping dengan jumlah langkah yang sama.',c:[[2,2],[2,5],[5,5]]},
 beda:{n:3,t:'Buat segitiga yang <b>ketiga sisinya berbeda</b>',h:'Geser puncaknya jauh dari tengah alas.',c:[[1,5],[6,5],[2,1]]},
 jajar:{n:4,t:'Buat <b>jajar genjang</b>',h:'Sisi atas dan bawah sama panjang, tetapi sisi atas digeser ke samping.',c:[[3,1],[6,1],[4,4],[1,4]]},
 ketupat:{n:4,t:'Buat <b>belah ketupat</b>',h:'Mulai dari titik tengah. Kiri dan kanan sama jauh, atas dan bawah sama jauh.',c:[[4,0],[6,3],[4,6],[2,3]]},
 miring:{n:4,t:'Tantangan: buat <b>persegi yang berdiri miring</b>',h:'Dari satu paku tengah, jalan sama jauh ke atas, bawah, kiri, dan kanan.',c:[[4,1],[6,3],[4,5],[2,3]]}};
const JADWAL_R=[['persegi','panjang','siku'],['sisi','kaki3','siku'],['kaki','siku','beda'],['kaki','sikukaki','jajar'],['sikukaki','jajar','ketupat'],['miring','ketupat','sikukaki']];

// ---------- potongan untuk tahap Bangun ----------
const kunciP=p=>[p.t,p.d,f2(p.w),f2(p.h)].join();
function setara(p,q){return kunciP(p)===kunciP(q)}
const setaraPutar=(p,q)=>{let r=p;for(let i=0;i<4;i++){if(setara(r,q))return true;r=putar(r)}return false};
function baki(R,b,d){const m={};b.forEach(p=>{if(p.hias)return;const k=kunciP(p)+p.c+p.s;(m[k]=m[k]||{p:{...p},n:0}).n++});let a=Object.values(m);const ada=q=>a.some(s=>setaraPutar(s.p,q));
 // pengecoh jenis lain
 const besar=a.slice().sort((x,y)=>y.p.w*y.p.h-x.p.w*x.p.h);let kc=0;
 const ganti={P:'O',O:'P',K:'S',E:'K',S:'K',R:'J',T:'R',H:'K',J:'R',B:'J',L:'M',M:'L'};
 for(const s of kocok(R,a.slice())){if(kc>=(d>3?2:d?2:2))break;const t=ganti[s.p.t],w=s.p.w,h=s.p.h;if(s.p.w<1.5||s.p.h<1.4)continue;let q={...s.p,t,d:0};if(t==='P'||t==='O')q.w=q.h=Math.max(w,h);else if(s.p.d%2)[q.w,q.h]=[h,w];if((t==='R'&&q.w===q.h)||(t==='K'&&Math.abs(q.h/q.w-.5)<.02)||(t==='K'&&Math.abs(q.h/q.w-.866)<.03))q.h+=1;if(!ada(q)&&!a.some(z=>z.p.t===q.t&&z.p.w===q.w)){a.push({p:q,n:1,kecoh:1});kc++}}
 // pengecoh ukuran: hanya persegi panjang, dengan label
 if(d>1){let n=0;for(const s of besar){if(s.p.t!=='R'||n>=(d>3?2:1)||s.p.w%1||s.p.h%1||s.p.h<2)continue;for(const [x,y] of kocok(R,[[1,0],[-1,0],[0,1],[0,-1]])){const q={...s.p,w:s.p.w+x,h:s.p.h+y};if(q.w<2||q.h<2||q.w>12||q.w===q.h||ada(q))continue;a.push({p:q,n:1,kecoh:1});n++;break}}}
 a.forEach(s=>{const p=s.p;if(d>1&&p.t==='R'&&p.w%1===0&&p.h%1===0){const f=d<3?x=>x+' m':x=>rb(x*100)+' cm';s.lb=`${f(p.w)} × ${f(p.h)}`}});
 if(d>0){let n=0;for(const s of kocok(R,a.slice())){if(n>=(d>2?4:3)||s.lb||SIMETRI[s.p.t]===1&&s.p.t!=='B'&&s.p.t!=='R')continue;if(s.p.t==='R')continue;const k=rn(R,1,3);let q=s.p;for(let i=0;i<k;i++)q=putar(q);if(kunciP(q)!==kunciP(s.p)){s.p=q;n++}}}
 return kocok(R,a).map((s,i)=>({...s,id:i}))}

// ---------- Rumah Hari Ini ----------
function rumahAcak(bib){const R=acakan(bib),W=pl(R,[8,10]),x=(12-W)/2,h=pl(R,[5,6,7]),y=12-h,wa=kocok(R,['c','y','h','p','t','w','o','b']),at=kocok(R,['m','n','u','g','k']).find(c=>c!==wa[0]),b=[],A=(t,d,X,Y,w,hh,c,s='',hias=false)=>b.push({t,d,x:X,y:Y,w,h:hh,c,s,hias});
 const jt=pl(R,['K','T','H2','S']),rh=pl(R,[3,4]);if(R()<.6)A('R',0,x+W-2.5,y-rh+.4,1,rh,'d','',true);
 A('R',0,x,y,W,h,wa[0],pl(R,['b','w']));
 if(jt==='K')A('K',0,x-1,y-rh,W+2,rh,at,'a');else if(jt==='T')A('T',0,x-1,y-rh,W+2,rh,at,'a');else if(jt==='H2'){A('H',0,x,y-W/4,W/2,W/4,at);A('H',0,x+W/2,y-W/4,W/2,W/4,at)}else{A('S',3,x-1,y-rh,W/2+1,rh,at,'a');A('S',0,6,y-rh,W/2+1,rh,at,'a')}
 if(jt==='K'||jt==='T')A(...pl(R,[['O',0,5.2,y-1.9,1.6,1.6,'l','j'],['B',0,5.4,y-1.9,1.2,1.6,'l','j'],['M',0,5,y-1.9,2,1.732,'l','j']]));
 const lb=pl(R,[2,3]);if(R()<.5){A('R',0,6-lb/2,8,lb,4,pl(R,['k','n','m']),'p')}else{A('H',0,6-lb/2,9-lb/2,lb,lb/2,'y');A('R',0,6-lb/2,9,lb,3,pl(R,['k','n','m']),'p')}
 const jj=pl(R,['P','O','M']),jw=jj==='M'?2:1.8,jh=jj==='M'?1.732:1.8;A(jj,0,x+.5,7.500,jw,jh,'l','j');A(jj,0,x+W-.5-jw,7.5,jw,jh,'l','j');
 if(W===10)for(const X of [0,10.4])A('E',0,X,12-1.386,1.6,1.386,'g');else for(const X of [0,10]){A('O',0,X+.1,9.200,1.8,1.8,'g');A('R',0,X+.8,11,.4,1,'k','',true)}
 return b.map(p=>p.t==='R'&&p.w===p.h?{...p,t:'P'}:p)}
