// nama, harga permainan (dibulatkan agar enak dihitung), nama stiker
const HARGA={
 kerupuk:['Kerupuk',1000,'Kiki Kriuk'],lolipop:['Lolipop',1000,'Loli Manis'],eslilin:['Es lilin',2000,'Elin Sejuk'],pisgor:['Pisang goreng',2000,'Duo Pisgor'],esteh:['Es teh',3000,'Teteh Esti'],donat:['Donat',4000,'Dodo Donat'],cilok:['Cilok',5000,'Cici Cilok'],susu:['Susu kotak',6000,'Susi Susu'],
 sampo:['Sampo saset',1000,'Popo Sampo'],kopi:['Kopi saset',1500,'Kopral Kopi'],telur:['Telur',2500,'Tutu Telur'],mi:['Mi instan',3500,'Mimi Mi'],sabun:['Sabun',4500,'Bubu Sabun'],gula:['Gula',5000,'Lala Gula'],teh:['Teh celup',7000,'Tito Teh'],kecap:['Kecap',9500,'Kek Kecap'],
 jeruk:['Jeruk',2500,'Juju Jeruk'],bayam:['Bayam',3000,'Bang Bayam'],wortel:['Wortel',3500,'Wowo Wortel'],apel:['Apel',5500,'Apin Apel'],mangga:['Mangga',6500,'Mamang Mangga'],pisang:['Pisang',12000,'Sisir Bersaudara'],nanas:['Nanas',12500,'Nana Nanas'],semangka:['Semangka',18000,'Mang Semangka'],
 tempe:['Tempe goreng',2500,'Tete Tempe'],nasi:['Nasi putih',5000,'Nasi Pulen'],esjeruk:['Es jeruk',6500,'Jeje Segar'],escampur:['Es campur',11000,'Campursari'],migoreng:['Mi goreng',14500,'Gogo Mi'],bakso:['Bakso',15000,'Baba Bakso'],soto:['Soto ayam',16500,'Soso Soto'],sate:['Sate ayam',18000,'Sasa Sate'],
 hapus:['Penghapus',2500,'Pipin Hapus'],pensil:['Pensil',3500,'Pepe Pensil'],buku:['Buku tulis',6500,'Bubuk Buku'],layang:['Layang-layang',8500,'Lala Layang'],yoyo:['Yoyo',12500,'Yoyok'],bola:['Bola',24000,'Bobo Bola'],mobil:['Mobil mainan',29000,'Momo Mobil'],boneka:['Boneka',37500,'Bubu Beruang'],
 balon:['Balon',7500,'Lolon Balon'],ikan:['Ikan hias',8500,'Koko Ikan'],gulali:['Gulali',9000,'Guli Gulali'],jagung:['Jagung bakar',11500,'Jaja Jagung'],tiket:['Tiket kincir',12000,'Titi Tiket'],lampu:['Lampion',18500,'Pipi Lampion'],topi:['Topi',22500,'Toto Topi'],martabak:['Martabak',32500,'Mama Martabak']};
const NM=id=>HARGA[id][0],HG=id=>HARGA[id][1];
// k: banyak jenis, q: paling banyak per jenis, b: cara bayar, m: batas uang, c: banyak pelanggan, pot: potongan, hit: hitung uang pembeli
const U0=[1000,2000,5000],U1=[500,1000,2000,5000,10000],U2=[...U1,20000],U3=[...U2,50000];
const TOKO=[
 {n:'Warung Jajan',ik:'donat',t:'Ribuan, sampai Rp10.000',w:'#f3483f',lagu:'jajan',u:U0,brg:['kerupuk','lolipop','eslilin','pisgor','esteh','donat','cilok','susu'],hari:[
  {t:'Satu jajanan',k:1,q:1,b:['satu'],m:10000},{t:'Dua jajanan',k:2,q:1,b:['satu','satu','pas'],m:10000},{t:'Beli beberapa',k:1,q:4,b:['satu'],m:10000},{t:'Dua jenis',k:2,q:2,b:['satu','satu','gabung'],m:10000},{t:'Hari ramai',k:2,q:3,b:['satu','gabung','pas'],m:10000,c:5}]},
 {n:'Toko Sembako',ik:'telur',t:'Harga dengan lima ratusan, sampai Rp20.000',w:'#2f9e62',lagu:'sembako',u:U1,brg:['sampo','kopi','telur','mi','sabun','gula','teh','kecap'],hari:[
  {t:'Ada lima ratusan',k:1,q:1,b:['satu'],m:10000},{t:'Beli beberapa',k:1,q:4,b:['satu'],m:20000},{t:'Dua jenis',k:2,q:1,b:['satu','satu','gabung'],m:20000},{t:'Kali lalu jumlah',k:2,q:3,b:['satu','gabung'],m:20000},{t:'Hari ramai',k:2,q:4,b:['satu','gabung','pas'],m:20000,c:5}]},
 {n:'Kios Buah Segar',ik:'semangka',t:'Sampai Rp50.000, menghitung uang pembeli',w:'#ff8a1f',lagu:'buah',u:U2,brg:['jeruk','bayam','wortel','apel','mangga','pisang','nanas','semangka'],hari:[
  {t:'Kembalian puluhan ribu',k:1,q:2,b:['satu'],m:20000},{t:'Hitung uang pembeli',k:2,q:1,b:['gabung'],m:50000,hit:1},{t:'Uangnya kurang?',k:2,q:2,b:['kurang','satu','kurang'],m:50000},{t:'Dua jenis buah',k:2,q:3,b:['satu','gabung'],m:50000,hit:1},{t:'Hari ramai',k:2,q:4,b:['satu','gabung','kurang'],m:50000,hit:1,c:5}]},
 {n:'Warung Makan',ik:'bakso',t:'Tiga pesanan, sampai Rp100.000',w:'#3d7be0',lagu:'makan',u:U3,brg:['tempe','nasi','esjeruk','escampur','migoreng','bakso','soto','sate'],hari:[
  {t:'Makan dan minum',k:2,q:1,b:['satu'],m:50000},{t:'Tiga pesanan',k:3,q:1,b:['satu','gabung'],m:100000,hit:1},{t:'Makan berdua',k:2,q:2,b:['satu','gabung','kurang'],m:100000,hit:1},{t:'Pesanan keluarga',k:3,q:2,b:['satu','gabung'],m:100000,hit:1},{t:'Hari ramai',k:3,q:3,b:['satu','gabung','kurang'],m:100000,hit:1,c:5}]},
 {n:'Toko Mainan',ik:'boneka',t:'Ada potongan harga',w:'#e5488f',lagu:'mainan',u:U3,brg:['hapus','pensil','buku','layang','yoyo','bola','mobil','boneka'],hari:[
  {t:'Potongan harga',k:1,q:1,b:['satu'],m:50000,pot:1},{t:'Dua barang',k:2,q:1,b:['satu','gabung'],m:100000,hit:1},{t:'Dua barang dan potongan',k:2,q:1,b:['satu','kurang'],m:100000,pot:1},{t:'Alat tulis sekelas',k:2,q:4,b:['satu','gabung'],m:100000,hit:1,pot:1},{t:'Hari ramai',k:3,q:2,b:['satu','gabung','kurang'],m:100000,hit:1,pot:1,c:5}]},
 {n:'Pasar Malam',ik:'lampu',t:'Tantangan juragan',w:'#7a4fd0',lagu:'malam',u:U3,brg:['balon','ikan','gulali','jagung','tiket','lampu','topi','martabak'],hari:[
  {t:'Uang receh tambahan',k:1,q:1,b:['receh'],m:50000},{t:'Dua jenis',k:2,q:2,b:['receh','satu'],m:100000,hit:1},{t:'Rombongan datang',k:2,q:4,b:['satu','gabung'],m:100000,hit:1},{t:'Tiga jenis',k:3,q:2,b:['receh','kurang','gabung'],m:100000,hit:1,pot:1},{t:'Malam puncak',k:3,q:3,b:['satu','gabung','kurang','receh'],m:100000,hit:1,pot:1,c:6}]}
];
// pelanggan: kesukaan dipakai agar tiap orang terasa berbeda
const ORG=[
 {n:'Bu Sari',o:{r:'hijab',b:'#8a5fd0',k:'#b48bf0'},h:'Selamat pagi, Dik!',c:'Tetangga sebelah yang suka memasak.'},
 {n:'Pak Budi',o:{r:'pendek',s:1,b:'#3d8bf2',x:'kerah kumis'},h:'Halo, juragan kecil!',c:'Ketua RT yang hafal nama semua orang.'},
 {n:'Dodi',a:1,o:{r:'poni',b:'#f3483f',x:'garis'},h:'Hai! Aku lapar, nih.',c:'Pulang bermain bola, pasti mampir.'},
 {n:'Kak Rina',o:{r:'panjang',b:'#ffb52e',x:'bunga'},h:'Hai, Dik!',c:'Mahasiswi yang suka memotret.'},
 {n:'Bang Jaka',o:{r:'helm',s:1,b:'#e06a1c',k:'#ff8a2b',x:'kerah'},h:'Permisi, mampir sebentar!',c:'Tukang ojek yang tahu jalan pintas.'},
 {n:'Nenek Ijah',o:{r:'sanggul',s:1,h:'#e9edf2',b:'#2f9e8a',x:'bunga kacamata'},h:'Assalamualaikum, Cucu.',c:'Punya resep kue rahasia.'},
 {n:'Lala',a:1,o:{r:'kuncir',b:'#ff7fb2',x:'garis'},h:'Hai hai!',c:'Selalu menabung di celengan ayam.'},
 {n:'Bu Guru Wati',o:{r:'hijab',s:1,b:'#c9824b',k:'#2f9e8a',x:'kerah kacamata'},h:'Halo, anak pintar!',c:'Senang melihat anak rajin berhitung.'},
 {n:'Pak Karto',o:{r:'caping',s:2,b:'#4d9a50',x:'kerah kumis'},h:'Wah, warungnya ramai!',c:'Petani yang bangun paling pagi.'},
 {n:'Koki Anton',o:{r:'koki',b:'#eef3f8',x:'kerah kumis'},h:'Saya perlu bahan masakan!',c:'Mencicipi semua makanan dengan mata tertutup.'},
 {n:'Kakek Slamet',o:{r:'peci',s:1,h:'#e9edf2',b:'#f4f0e6',k:'#2c3550',x:'janggut sarung'},h:'Selamat siang, Nak.',c:'Jago bercerita tentang zaman dulu.'},
 {n:'Dokter Maya',o:{r:'panjang',s:1,b:'#ffffff',x:'jas'},h:'Halo, sudah minum air?',c:'Mengingatkan semua orang untuk cuci tangan.'},
 {n:'Kak Bayu',o:{r:'keriting',s:2,b:'#ffb52e',x:'garis'},h:'Yo, apa kabar?',c:'Anak band yang memainkan kendang.'},
 {n:'Putri',a:1,o:{r:'hijab',b:'#ffb52e',k:'#ff8fbd',x:'bunga'},h:'Halo, aku mau beli!',c:'Membawa daftar belanja dari ibunya.'},
 {n:'Pak Satpam Toni',o:{r:'topi',s:2,b:'#4a5f8f',k:'#2c3550',x:'kerah'},h:'Aman, Dik?',c:'Penjaga kompleks yang murah senyum.'},
 {n:'Mbak Dewi',o:{r:'sanggul',b:'#d9405f',x:'bunga melati'},h:'Permisi, Dik.',c:'Penari tradisional yang mau pentas.'},
 {n:'Pak Pos Eko',o:{r:'topi',s:1,b:'#f08a24',k:'#e06a1c',x:'kerah'},h:'Ada kiriman senyum!',c:'Mengantar surat dengan sepeda.'},
 {n:'Om Ferry',o:{r:'botak',s:1,b:'#38a3b8',x:'kacamata garis'},h:'Halo, halo!',c:'Tukang cukur yang suka melawak.'},
 {n:'Bang Ucok',o:{r:'keriting',s:1,b:'#2f9e62',x:'celemek janggut',h:'#2f1d16'},h:'Bah, lengkap kali warungmu!',c:'Pedagang pasar dengan suara paling keras.'},
 {n:'Tante Mei',o:{r:'panjang',b:'#e5488f',x:'kacamata bunga'},h:'Hai, sayang!',c:'Punya toko jahit di ujung jalan.'},
 {n:'Oren',z:1,o:{khusus:'oren'},h:'Meong! Meong!',c:'Kucing kampung yang ternyata bisa belanja.'},
 {n:'Robot Bibip',z:1,o:{khusus:'robot'},h:'Bip bip. Halo, manusia.',c:'Robot yang belajar cara berbelanja.'},
 {n:'Astronaut Zaki',z:1,o:{khusus:'astro'},h:'Bekal ke bulan, tolong!',c:'Mampir sebelum terbang ke luar angkasa.'},
 {n:'Zorp',z:1,o:{khusus:'alien'},h:'Zip zorp! Salam, Bumi!',c:'Tamu dari planet jauh, suka jajanan Bumi.'}
];
const PENJAGA=[['Hijab','hijab'],['Kuncir','kuncir'],['Pendek','pendek'],['Panjang','panjang'],['Poni','poni'],['Topi','topi']],BAJU=['#f3483f','#3d8bf2','#8a5fd0','#2f9e62','#f08a24','#e5488f'];
const MISI=[
 {id:'layan',ic:'🧺',n:5,t:'Layani 5 pelanggan'},
 {id:'tutup',ic:'🏪',n:1,t:'Selesaikan 1 hari berjualan'},
 {id:'tepat',ic:'💵',n:3,t:'Beri kembalian tepat 3 kali tanpa bantuan'},
 {id:'kilat',ic:'⚡',n:1,t:'Main Kasir Kilat satu kali'},
 {id:'pecah',ic:'🐷',n:1,t:'Main Pecah Celengan satu kali'},
 {id:'bintang',ic:'⭐',n:3,t:'Dapatkan 3 bintang dalam satu hari berjualan',max:1}
];
const MEDALI=['🥉','🥈','🥇','🏅','🎖️','🏆'];
