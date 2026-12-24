// Isi permainan. Bangunan ditulis per potongan: "jenis+arah x y lebar tinggi warna gaya". Tanda - di depan = hiasan yang muncul sendiri di akhir.
const NAMA={P:'persegi',R:'persegi panjang',K:'segitiga sama kaki',E:'segitiga sama sisi',S:'segitiga siku-siku',O:'lingkaran',H:'setengah lingkaran',T:'trapesium',J:'jajar genjang',B:'belah ketupat',L:'segi lima',M:'segi enam'};
const SIFAT={P:'keempat sisinya sama panjang',R:'sisi yang berhadapan sama panjang',K:'dua sisinya sama panjang',E:'ketiga sisinya sama panjang',S:'salah satu sudutnya siku-siku',O:'tidak punya sudut',H:'satu sisinya lurus, satunya melengkung',T:'punya sepasang sisi yang sejajar',J:'sisi yang berhadapan sejajar dan sama panjang',B:'keempat sisinya sama panjang dan sisinya miring',L:'punya 5 sisi',M:'punya 6 sisi'};
const KAWASAN=[
 {n:'Kampung Ceria',t:'Persegi, persegi panjang, dan lingkaran',c:['#bfe6f7','#8fcf74','#6bb457'],g:[
  {n:'Rumah Mungil',b:'-R 8.5 1.5 1.2 3 d;R 1 6 10 6 c b;K0 0 2 12 4 m a;R 5 8 2 4 k p;P 2 8 2 2 l j;P 8 8 2 2 l j;O 5.2 3.7 1.6 1.6 l j'},
  {n:'Pos Ronda',b:'P 3 4 6 6 y w;R 2 4 1 6 k;R 9 4 1 6 k;P 5 6 2 2 l j;T0 0 2 12 3 g a;R 1 10 10 2 a b;-R 9.8 5 .7 2 o;-R 5.7 .4 .6 1.6 d'},
  {n:'Warung Kelontong',b:'R 1 4 10 8 h b;R 2 1 8 3 y;T0 0 4 12 2 m s;P 2 7 3 3 l j;R 7 7 3 5 k p;O 5 1.5 2 2 o;-R 1.5 10.4 4 1.6 o w'},
  {n:'Rumah Kelinci',b:'P 2 11 1 1 d;P 9 11 1 1 d;R 1 5 10 6 o w;K0 0 1 12 4 g a;O 4.5 6.5 3 3 d;P 2 7 1.5 1.5 l j;P 8.5 7 1.5 1.5 l j;-O 5.3 2.7 1.4 1.4 w;-R 4.5 9.8 3 1.200 k w'},
  {n:'Rumah Pohon',b:'O 0 1 5 5 g;O 7 1 5 5 g;R 5 7 2 5 k w;R 3 3 6 4 y w;K0 2 0 8 3 m a;R 1 7 10 1 o w;P 4 4 1.5 1.5 l j;R 6.5 4 1.5 3 k p;-R 8 8 .3 4 k;-R 9.7 8 .3 4 k;-R 8 9 2 .3 k;-R 8 10 2 .3 k;-R 8 11 2 .3 k'}]},
 {n:'Taman Bermain',t:'Bermacam segitiga',c:['#c9ecf2','#a5d66d','#7dba4d'],g:[
  {n:'Tenda Kemah',b:'-R 5.850 .5 .3 3 k;E1 6.1 .5 1.3 1.5 m;K0 1 3 10 9 o;K0 4 6 4 6 n;S0 6 6 2 6 y;E0 0 9.4 3 2.6 g;E0 9 9.4 3 2.6 g;O 5.3 4 1.4 1.4 w'},
  {n:'Kincir Angin',b:'T0 2.5 4 7 8 c b;H0 4 2 4 2 m;R 5 9 2 3 k p;P 5 6 2 2 l j;S0 6 0 1.5 3 b;S1 6 3 3 1.5 b;S2 4.5 3 1.5 3 b;S3 3 1.5 3 1.5 b;O 5.4 2.4 1.2 1.2 y'},
  {n:'Gazebo Bunga',b:'R 1 11 10 1 a;R 1 6 1 5 w;R 10 6 1 5 w;R 4 6 1 5 w;R 7 6 1 5 w;K0 0 2.5 12 3.5 t a;E0 5 .8 2 1.73 y;S0 2 9 2 2 h;S3 8 9 2 2 h;R 5 9.5 2 1.5 k w;-O 2 8.6 .9 .9 p;-O 9.1 8.6 .9 .9 p;-O 2.8 9.6 .8 .8 y;-O 8.400 9.6 .8 .8 y'},
  {n:'Kastel Mainan',b:'R 2 6 8 6 p b;R 0 5 3 7 c b;R 9 5 3 7 c b;K0 0 1 3 4 u a;K0 9 1 3 4 u a;K0 4 2 4 4 u a;H0 4 8 4 2 k;R 4 10 4 2 k w;P 1 7 1 1.0 l j;P 10 7 1 1 l j;-E1 1.5 0 1.040 1.2 y;-E1 10.5 0 1.040 1.2 y'},
  {n:'Kincir Ria',b:'O 1 0 10 10 u;O 2 1 8 8 w;K0 3 5 6 6 d;S1 6 5 3 3 p;S3 3 2 3 3 p;S0 6 2 3 3 y;S2 3 5 3 3 y;P 5.2 0 1.6 1.6 m;P 5.2 8.4 1.6 1.6 m;P .5 4.2 1.6 1.6 b;P 9.9 4.2 1.6 1.6 b;O 5.2 4.2 1.6 1.6 o;R 1 11 10 1 g'}]},
 {n:'Jalan Niaga',t:'Ukuran dalam meter',c:['#ffe3c4','#c9b28f','#a98f69'],g:[
  {n:'Toko Roti',b:'R 1 3 10 9 c b;R 3 1 6 2 k w;T0 0 5 12 2 o s;R 2 8 4 3 l j;R 7 8 3 4 k p;H0 4 1.5 1.5 .75 y;H0 5.25 1.5 1.5 .75 y;H0 6.5 1.5 1.5 .75 y;P 2 3.4 1.4 1.4 l j;P 8.6 3.4 1.4 1.4 l j'},
  {n:'Kedai Es Krim',b:'R 1 7 10 5 p b;R 0 6 12 1 w;K2 3 3 6 3.6 o s;O 3 0 3.4 3.4 t;O 5.6 0 3.4 3.4 w;R 2 8 3 4 t p;R 6 8 4 2 l j;J0 6 10.4 4 1 y;-O 6.900 -.1 .9 .9 m'},
  {n:'Kantor Pos',b:'R 0 5 12 7 o b;T0 1 3 10 2 m a;R 4 1 4 3 w;K2 4 1 4 1.6 c;R 5 8 2 4 n p;R 1 7 3 2 l j;R 8 7 3 2 l j;H0 4.5 6.5 3 1.5 y;R 1 10 3 1 c;R 8 10 3 1 c'},
  {n:'Perpustakaan',b:'R 1 5 10 7 t b;K0 0 1 12 4 n a;R 2 6 1 6 w;R 9 6 1 6 w;R 4 6 1 6 w;R 7 6 1 6 w;R 5 8 2 4 k p;J0 4 2.6 2 1.6 y;J1 6 2.6 2 1.6 y;R 0 11.4 12 .6 a'},
  {n:'Stasiun Kereta',b:'R 0 6 12 6 c b;H0 3 2 6 3 m;R 3 5 6 7 o b;O 5 3 2 2 d k;H0 4.500 7 3 1.5 l;R 4.5 8.5 3 3.5 n p;R 0 5 3 1 d;R 9 5 3 1 d;P .5 7 2 2 l j;P 9.5 7 2 2 l j;K0 4.7 .4 2.6 1.6 y'}]},
 {n:'Pusat Kota',t:'Meter dan sentimeter',c:['#cfe4fb','#b9cf9a','#8fae72'],g:[
  {n:'Sekolah',b:'R 0 6 12 6 y b;R 4 4 4 8 c b;K0 3 1 6 3.4 m a;O 5.2 2.4 1.6 1.6 d k;R 5 8 2 4 k p;P 1 7 2 2 l j;P 9 7 2 2 l j;R 0 5 4 1 m;R 8 5 4 1 m;R 4.5 5 3 2 l j;-R 1.6 1 .2 4 d;-R 1.8 1 1.6 .5 m;-R 1.8 1.5 1.6 .5 w'},
  {n:'Puskesmas',b:'R 1 5 10 7 w b;R 0 4 12 1 t;P 4 1 4 4 w;O 4.5 1.5 3 3 c +;R 5 8 2 4 b p;P 2 6 2 2 l j;P 8 6 2 2 l j;P 2 9 2 2 l j;P 8 9 2 2 l j;J0 4 6.4 4 1 g'},
  {n:'Masjid',b:'R 1.5 6 9 6 w b;H0 3 2.5 6 3 g;R 1.5 5.5 9 .5 g;R 0 4 1.5 8 c;R 10.5 4 1.5 8 c;K0 0 1.500 1.5 2.5 g;K0 10.5 1.5 1.5 2.5 g;H0 4.5 7.5 3 1.5 t;P 4.5 9 3 3 t p;H0 2.4 8 1.6 .8 l;H0 8 8 1.6 .8 l;R 2.4 8.8 1.6 1.7 l j;R 8 8.8 1.6 1.7 l j;-O 5.5 .7 1 1 y;-R 5.9 1.7 .2 .9 y'},
  {n:'Pos Pemadam',b:'R 0 5 9 7 m b;R 9 1 3 11 o b;T0 8 0 4 1.500 d;R 1 7 3 5 a w;R 5 7 3 5 a w;R 0 4 9 1 w;P 10 2 1 1 l j;P 10 4 1 1 l j;R 10 9 1 3 k p;O 3.5 5.2 1.6 1.6 y;S0 0 2 2 2 d;S3 7 2 2 2 d'},
  {n:'Balai Kota',b:'R 0 6 12 6 c b;R 4 3 4 3 w b;H0 4 1 4 2 t;K0 3 5 6 2 o;R 3 7 1 5 w;R 8 7 1 5 w;R 5 8 2 4 k p;B0 5.2 3.4 1.6 2 y;P .6 7.4 1.6 1.6 l j;P 9.8 7.4 1.6 1.6 l j;R 0 11.2 12 .8 a;-R 5.9 0 .2 1.1 d;-R 6.1 0 1.300 .35 m;-R 6.1 .35 1.3 .35 w'}]},
 {n:'Pesisir Biru',t:'Kilometer dan bangun miring',c:['#bfe9f5','#f1dba6','#2f9fc4'],g:[
  {n:'Mercusuar',b:'T0 3 4 6 8 w b;R 3.6 9 4.8 1.4 m;R 4.1 6 3.8 1.4 m;R 4 3 4 1 d;R 5 1.5 2 1.5 y;K0 4 0 4 1.6 m a;H0 5.200 10.4 1.6 .8 k;R 5.2 11.2 1.6 .8 k;S0 9 10.500 3 1.5 a;S3 0 10.5 3 1.5 a'},
  {n:'Rumah Panggung',b:'R 1.500 9 1 3 k;R 5.5 9 1 3 k;R 9.5 9 1 3 k;R 1 5 10 4 y w;T0 0 1 12 4 m a;R 5 6 2 3 k p;P 2 6 2 2 l j;P 8 6 2 2 l j;R 0 9 12 .8 o w;J0 6.500 9.8 3 2.200 o w;B0 5.2 2 1.6 2 c'},
  {n:'Kapal Nelayan',b:'T2 0 8 12 3 b;R 3 5 5 3 w w;R 2.6 4 6 1 o;P 4 5.6 1.5 1.5 l j;P 6 5.6 1.5 1.5 l j;R 9 1 .5 7 k;S0 9.500 2 2.5 4 y;S3 6.200 1 2.800 3 m;J0 1 8.4 4 .8 w;O 8 8.600 1.4 1.4 c;R 0 11 12 1 l'},
  {n:'Jembatan Gantung',b:'R 0 8 12 1 d;R 2 2 1 10 m;R 9 2 1 10 m;S0 3 3 3 5 y;S3 6 3 3 5 y;S3 0 4 2 4 y;S0 10 4 2 4 y;E0 1.6 .400 1.8 1.6 o;E0 8.6 .4 1.8 1.6 o;R 0 11 12 1 l;J0 4 6.600 4 1.4 b'},
  {n:'Akuarium Raksasa',b:'R 0 5 12 7 n b;H0 1 1 10 5 t;M0 1 7 3 2.6 l j;M0 8 7 3 2.6 l j;R 4.5 8 3 4 y p;B0 4.500 2.6 2.4 1.6 o;K3 6.5 2.600 1.2 1.6 o;R 0 5 12 .8 w;H0 4.5 6.5 3 1.5 l;O 2.7 4 .8 .8 w;O 8.500 3 .8 .8 w'}]},
 {n:'Kota Masa Depan',t:'Semua bentuk dan ukuran',c:['#d8d3fa','#b7a6e0','#8b78c4'],g:[
  {n:'Roket Angkasa',b:'R 4 4 4 6 w;K0 4 0 4 4 m;O 5 5 2 2 b;S3 2 7 2 3 o;S0 8 7 2 3 o;T0 4 10 4 1 d;K2 5.2 11 1.6 1 y;R 4 8.4 4 .8 n;R 0 4 1 8 a;R 0 5 4 .5 a;R 0 9 2 .5 a'},
  {n:'Rumah Lebah Pintar',b:'M0 3.6 .4 4.6 4 y;M0 .1 2.4 4.6 4 o;M0 7.1 2.4 4.6 4 o;M0 3.6 4.4 4.6 4 c;M0 .1 6.4 4.6 4 y;M0 7.1 6.4 4.6 4 y;M0 3.6 8 4.6 4 o;H0 5 9.600 1.8 .9 k;R 5 10.5 1.8 1.5 k p;O 5 1.5 1.8 1.8 l j;O 1.5 3.5 1.8 1.8 l j;O 8.500 3.5 1.8 1.8 l j'},
  {n:'Observatorium',b:'R 1 7 10 5 a b;J0 6 1.8 5 1.6 d;H0 2 3 8 4 b;R 0 6.500 12 1 n;L0 1.600 8.4 2 1.9 y;L0 8.4 8.4 2 1.9 y;R 5 9 2 3 n p;O 4 4.4 1.4 1.4 w;O 3 0 1 1 y;O .6 2.2 .8 .8 y'},
  {n:'Menara Kristal',b:'R 1 7 3 5 b;R 8 7 3 5 b;K0 1 3 3 4 t;K0 8 3 3 4 t;R 4 4 4 8 u;K0 4 0 4 4 p;B0 5 5 2 3 y;B0 1.750 8 1.5 2 l;B0 8.750 8 1.5 2 l;T0 4 9.500 4 2.5 n;R 5.3 10 1.4 2 y p;L0 5.2 1.9 1.6 1.520 w'},
  {n:'Istana Pelangi',b:'R 1 6 10 6 w b;R 0 4 2 8 p b;R 10 4 2 8 p b;R 3 4 2 8 y b;R 7 4 2 8 y b;K0 0 1 2 3 u a;K0 10 1 2 3 u a;H0 3 3 2 1 m;H0 7 3 2 1 m;T0 4.500 3 3 3 t;L0 5 1.1 2 1.9 o;H0 4.900 8 2.2 1.1 k;R 4.9 9.1 2.2 2.9 k p;B0 .500 6 1 1.6 l;B0 10.5 6 1 1.6 l;M0 5 6 2 1.732 l j'}]}];
KAWASAN.forEach((k,i)=>k.g.forEach((g,j)=>{g.b=baca_b(g.b);g.i=i;g.j=j}));

// ---------- stiker warga ----------
const URUT_B=['O','K','P','R','T','B','L','M'],SISI_B={O:'Aku tidak punya sudut sama sekali.',K:'Aku punya 3 sisi dan 3 sudut.',P:'Keempat sisiku sama panjang.',R:'Sisiku yang berhadapan sama panjang.',T:'Aku punya sepasang sisi yang sejajar.',B:'Keempat sisiku sama panjang, dan semuanya miring.',L:'Aku punya 5 sisi dan 5 sudut.',M:'Aku punya 6 sisi dan 6 sudut.'},NAMA_W={...NAMA,K:'segitiga'};
const WSET=[
 {n:'Tukang Bangunan',it:'🔨 Palupi|🪚 Gerga|🧱 Batara|🪜 Tangga|🔧 Kuncoro|📐 Siku|🖌️ Kuasmi|🔩 Bautina',t:['helm','helm','caping'],c:['#f28b36','#3f86d9','#22a59c','#d9513c'],tc:['#ffc93c','#d9513c','#4ba65c']},
 {n:'Penjual Ramai',it:'🍞 Rotina|🍦 Eskimo|🍜 Bakmi|📚 Bukari|💐 Mawar|🍉 Semang|🎈 Balonku|🥕 Wortini',t:['koki','bunga','caping'],c:['#f083ab','#a3d163','#8c67cf','#f28b36'],tc:['#f083ab','#ff8b5c','#ffc93c']},
 {n:'Anak Hujan',it:'☂️ Payung|🐸 Kodi|🥣 Sopia|🧦 Kakika|🌈 Lengkung|💧 Tetes|🐌 Lamban|⚡ Kilat',t:['kupluk','kupluk','bunga'],c:['#3f86d9','#4ba65c','#22a59c','#8c67cf'],tc:['#d9513c','#ffb43c','#2b4f8c']},
 {n:'Bajak Laut Baik',it:'🗺️ Petana|⚓ Jangkar|🦜 Beoku|🔭 Teropo|🐙 Guritno|🐚 Kerani|⛵ Layaro|🪙 Koino',t:['bajak'],c:['#d9513c','#22a59c','#ffb43c','#3f86d9'],tc:['#33384d']},
 {n:'Pesta Kota',it:'🎸 Gitaro|🥁 Tambora|🎺 Terompi|🎂 Kuetar|🎁 Kadonya|🎤 Lalana|🪁 Layangi|🎉 Horeni',t:['pesta','pesta','bunga'],c:['#ffb43c','#f083ab','#3f86d9','#a3d163'],tc:['#d9513c','#8c67cf','#22a59c']},
 {n:'Kerajaan Bentuk',it:'👑 Raja Bundar|🪄 Penyihir Lancip|📜 Juru Tulis|🛡️ Penjaga|🏹 Pemanah|💎 Putri Permata|🕯️ Lilin|🐉 Naganaga',t:['mahkota','sihir','sihir'],c:['#8c67cf','#d9513c','#f083ab','#22a59c'],tc:['#ffc93c','#2b4f8c','#8c67cf']}];
WSET.forEach(s=>s.it=s.it.split('|').map(x=>{const i=x.indexOf(' ');return {e:x.slice(0,i),n:x.slice(i+1)}}));
const STIK=WSET.flatMap((s,i)=>s.it.map((x,j)=>({...x,set:i,id:i*8+j,b:URUT_B[j],r:{b:URUT_B[j],c:s.c[(j*3+i)%s.c.length],t:s.t[j%s.t.length],tc:s.tc[(j+i)%s.tc.length],m:(j+i*2)%3,u:(j+i)%2,ang:(j+i)%3===0,e:x.e}})));

const WARNA_H=[['Kuning','#ffc93c'],['Merah','#e2553f'],['Biru','#3f86d9'],['Hijau','#4ba65c'],['Pink','#f083ab'],['Ungu','#8c67cf'],['Putih','#fffaf0'],['Toska','#22a59c']];
// hiasan helm: terbuka saat semua bangunan di satu kawasan selesai (-1 = sejak awal)
const HELM=[['polos','Polos',-1],['garis','Garis',0],['bintang','Bintang',1],['lampu','Senter',2],['telinga','Telinga kucing',3],['baling','Baling-baling',4],['mahkota','Mahkota',5]];
const PIALA=['🥉','🥈','🥇','🏅','🎖️','🏆'];
const MISI=[
 {id:'bangun',ic:'🏠',n:1,t:'Selesaikan 1 bangunan sampai berdiri'},
 {id:'potongan',ic:'📐',n:15,t:'Pasang 15 potongan bangun datar'},
 {id:'harian',ic:'🌞',n:1,t:'Bangun Rumah Hari Ini'},
 {id:'mata',ic:'🔍',n:1,t:'Main Mata Arsitek satu kali'},
 {id:'bebas',ic:'✏️',n:1,t:'Simpan 1 rancangan di Bengkel Bebas'},
 {id:'kota',ic:'🗺️',n:5,t:'Taruh 5 benda baru di Kotaku'},
 {id:'tiga',ic:'⭐',n:1,t:'Dapatkan 3 bintang di satu bangunan'}];

// ---------- isi Kotaku ----------
// [kode, nama, bintang yang dibutuhkan, gambar dalam kotak 100x100]
const TAMAN=[
 ['pohon','Pohon',0,()=>pohon(50,94,1.05)],['pinus','Pinus',0,()=>pohon(50,94,.95,1)],
 ['bunga','Bunga',0,()=>[[24,70,'#f083ab'],[52,82,'#ffc93c'],[78,68,'#d9513c'],[40,50,'#fffaf0'],[68,42,'#8c67cf']].map(([x,y,c])=>`<path d="M${x} ${y}V${y+14}" stroke="#3d9150" stroke-width="4"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="3.500" fill="#7d4a1c"/>`).join('')],
 ['semak','Semak',4,()=>'<path d="M10 90Q4 62 28 62Q34 40 54 50Q76 40 80 64Q98 66 90 90Z" fill="#3d9150"/><circle cx="34" cy="74" r="4" fill="#d9513c"/><circle cx="56" cy="66" r="4" fill="#d9513c"/><circle cx="72" cy="80" r="4" fill="#d9513c"/>'],
 ['bangku','Bangku',8,()=>'<path d="M14 46H86V56H14ZM10 64H90V74H10Z" fill="#a3683c"/><path d="M20 40V92M80 40V92" stroke="#56627c" stroke-width="6"/>'],
 ['lampu','Lampu jalan',12,()=>'<path d="M50 94V26" stroke="#56627c" stroke-width="7"/><path d="M36 94H64" stroke="#56627c" stroke-width="8"/><circle cx="50" cy="20" r="26" fill="#ffe680" opacity=".45"/><circle cx="50" cy="20" r="14" fill="#ffe680"/>'],
 ['pancur','Air mancur',18,()=>'<path d="M10 70H90L80 94H20Z" fill="#aab6c4"/><ellipse cx="50" cy="70" rx="40" ry="8" fill="#6cc4ea"/><path d="M50 68V30M50 32Q30 14 24 62M50 32Q70 14 76 62" stroke="#d9f2fd" stroke-width="6" fill="none" stroke-linecap="round"/>'],
 ['jajan','Gerobak jajan',26,()=>'<path d="M16 48H84V78H16Z" fill="#d9513c"/><path d="M8 28H92L84 46H16Z" fill="#ffc93c"/><path d="M29 28H50V46H33ZM71 28H92L84 46H67Z" fill="#fffaf0"/><circle cx="32" cy="84" r="10" fill="#3a2a2a"/><circle cx="68" cy="84" r="10" fill="#3a2a2a"/><path d="M26 56H74V68H26Z" fill="#fbe3b8"/>'],
 ['ayunan','Ayunan',36,()=>'<path d="M14 94L28 18H72L86 94M28 18L40 94M72 18L60 94" stroke="#3f86d9" stroke-width="6" fill="none"/><path d="M42 20V66M58 20V66" stroke="#3a2a2a" stroke-width="3"/><path d="M36 64H64V72H36Z" fill="#ffc93c"/>'],
 ['balon','Balon udara',48,()=>'<circle cx="50" cy="36" r="32" fill="#f083ab"/><path d="M50 4C30 20 34 54 50 68C66 54 70 20 50 4Z" fill="#ffc93c"/><path d="M34 62L42 80M66 62L58 80" stroke="#3a2a2a" stroke-width="3"/><path d="M40 78H60V94H40Z" fill="#a3683c"/>'],
 ['patung','Patung bintang',62,()=>'<path d="M30 74H70V94H30Z" fill="#aab6c4"/><path d="M50 10l13 24 27 5-19 19 4 27-25-12-25 12 4-27-19-19 27-5Z" fill="#ffc93c"/>'],
 ['pelangi','Pelangi',80,()=>['#d9513c','#f28b36','#ffc93c','#4ba65c','#3f86d9'].map((c,i)=>`<path d="M${8+i*7} 88A${42-i*7} ${50-i*7} 0 0 1 ${92-i*7} 88" fill="none" stroke="${c}" stroke-width="7.500"/>`).join('')]];
