// Laut, perhentian, awak kapal, stiker, misi.
// awak: nama|hewan|w|p|t|m|a|b|x
const AW=s=>{const [n,h,w,p,t,m,a,b,x]=s.split('|');return {n,h,w,p,t,m,a,b,x}};
// j = jenis permainan, g = jenis soal, q = banyak soal, k = ajakan
const LAUT=[
 {n:'Teluk Kelapa',t:'Perkalian bersusun tanpa menyimpan',lagu:'teluk',lv:[
  {aw:AW('Momo|monyet|#9a6238|#f3cfa0|bulat|moncong|bandana|#d23b30|muka'),j:'kemudi',g:['kali','puluhan'],q:8,t:'Belajar memegang kemudi',k:'Ayo belajar memegang kemudi! Lewati gerbang yang benar.'},
  {aw:AW('Kuku|kucing|#f0a13a|#fff1d6|lancip|kucing|tambal|#2767b8'),j:'tukar',g:['tanpa'],q:3,t:'Menghitung koin dan kantong',k:'Koinku banyak sekali. Bantu aku menghitungnya!'},
  {aw:AW('Bobi|bebek|#ffd84a|#fff3bd|tanpa|bebek|kelasi|#d23b30'),j:'meriam',g:['tanpa:pandu'],q:4,t:'Bersusun langkah demi langkah',k:'Ayo perang jeli! Tembakkan jeli dengan perkalian bersusun.'},
  {aw:AW('Tutu|tikus|#a7adbd|#f4c6cf|bulat|kucing|anting|#1f8a68'),j:'gali',g:['puluhan','tanpa'],q:5,t:'Mencari harta di pasir',k:'Aku mencium bau harta! Gali di angka yang tepat.'},
  {aw:AW('Kinoi|kelinci|#f6efe4|#f7b9c4|panjang|gigi|topi|#7b4bb5'),j:'bos',g:['puluhan','tanpa:pandu','tanpa:sendiri','tanpa2:sendiri','puluhan','tanpa2:sendiri'],q:6,t:'Kapiting, penguasa teluk',b:'Kapiting',k:'Kapiting menjepit potongan peta. Siapkan meriam jeli!'}]},
 {n:'Pulau Berbagi',t:'Pembagian',lagu:'berbagi',lv:[
  {aw:AW('Paku|panda|#fbfbf5|#fff|bulat|moncong|bandana|#1f8a68|panda'),j:'bagi',g:['rata'],q:4,t:'Membagi koin sama rata',k:'Semua awak harus dapat sama banyak. Bisa membaginya?'},
  {aw:AW('Gaga|gajah|#8fb0c9|#f2c3cb|lebar|belalai|kelasi|#d23b30'),j:'bagi',g:['kelompok'],q:4,t:'Memasukkan koin ke kantong',k:'Tolong masukkan koin ini ke kantong, isinya harus sama!'},
  {aw:AW('Pipin|pinguin|#39435e|#fff|tanpa|paruh|topi|#2767b8|muka'),j:'kemudi',g:['bagi'],q:8,t:'Gerbang pembagian',k:'Banyak karang di sini. Pilih gerbang yang benar, Kapten!'},
  {aw:AW('Rara|rubah|#ee7a35|#fff1dc|lancip|kucing|kaca|#7b4bb5'),j:'gali',g:['bagi'],q:6,t:'Harta hasil pembagian',k:'Petaku penuh soal pembagian. Gali bersamaku!'},
  {aw:AW('Beru|beruang|#8a5a3a|#e9c59a|bulat|moncong|tambal|#d23b30'),j:'bos',g:['bagi','bagi','tanpa:sendiri','bagi','bagi','tanpa2:sendiri','bagi'],q:7,t:'Kura Tua, penjaga pulau',b:'Kura Tua',k:'Kura Tua tertidur di atas potongan peta. Bangunkan dengan jeli!'}]},
 {n:'Selat Badai',t:'Perkalian bersusun dengan menyimpan',lagu:'badai',lv:[
  {aw:AW('Kodi|katak|#67b84f|#d9f2b8|atas|lebar|anting|#f59a2c|titik'),j:'tukar',g:['simpan1'],q:3,t:'Menukar 10 koin jadi 1 kantong',k:'Kalau koinnya lebih dari 10, kita tukar jadi kantong!'},
  {aw:AW('Lala|landak laut|#5f6fb8|#c3ccf2|duri|tawa|tanpa|#d23b30'),j:'meriam',g:['simpan1:pandu'],q:4,t:'Menyimpan, dipandu',k:'Angka simpanan itu seperti kantong tadi. Coba, yuk!'},
  {aw:AW('Wawa|walrus|#a8714f|#f0d2ae|tanpa|taring|kelasi|#2767b8'),j:'meriam',g:['simpan:pandu'],q:4,t:'Menyimpan, makin besar',k:'Ombak makin tinggi, angkanya juga. Kamu pasti bisa!'},
  {aw:AW('Hari|harimau|#f59a2c|#fff1d6|bulat|kucing|bandana|#1f8a68|loreng'),j:'meriam',g:['simpan1:sendiri','simpan:sendiri'],q:4,t:'Menyimpan, isi sendiri',k:'Sekarang isi kotaknya sendiri, seperti di buku!'},
  {aw:AW('Hunta|burung hantu|#8b6bb0|#e9d8f5|lancip|paruh|kaca|#f59a2c|muka'),j:'bos',g:['simpan1:pandu','simpan1:sendiri','simpan:pandu','simpan:sendiri','simpan:sendiri'],q:5,t:'Kapal Hantu yang pemalu',b:'Kapal Hantu',k:'Kapal Hantu membawa potongan peta. Ia pemalu, kok. Warnai dengan jeli!'}]},
 {n:'Laut Beo',t:'Pembagian bersisa',lagu:'beo',lv:[
  {aw:AW('Beo|burung beo|#35a06c|#f7cf3c|jambul|paruh|tambal|#d23b30'),j:'bagi',g:['sisa'],q:4,t:'Sisanya untuk Beo',k:'Koin yang tidak cukup dibagi itu namanya sisa. Sisanya untukku, ya!'},
  {aw:AW('Anja|anjing|#e6c08a|#fff3dd|turun|moncong|anting|#2767b8'),j:'kemudi',g:['sisa'],q:8,t:'Gerbang bersisa',k:'Gerbang di sini punya sisa. Hati-hati memilih!'},
  {aw:AW('Gita|gurita|#d978b8|#f8cfe6|tanpa|tawa|topi|#7b4bb5|titik'),j:'meriam',g:['sisa'],q:6,t:'Meriam pembagian bersisa',k:'Cari hasil dan sisanya, lalu tembakkan jelinya!'},
  {aw:AW('Koko|koala|#9aa4b2|#f4d5dc|lebar|moncong|kelasi|#1f8a68'),j:'botol',g:['bagi','sisa','sisa','tafsir'],q:4,t:'Surat dalam botol',k:'Ada botol berisi surat! Ayo baca dan pecahkan soalnya.'},
  {aw:AW('Rusi|rusa|#b9794a|#f3d5ab|tanduk|moncong|bandana|#d23b30'),j:'bos',g:['sisa','bagi','sisa','simpan1:sendiri','sisa','bagi','sisa'],q:7,t:'Raja Beo yang suka sisa',b:'Raja Beo',k:'Raja Beo minta semua sisa. Tunjukkan kamu jago membagi!'}]},
 {n:'Karang Raksasa',t:'Perkalian ratusan dan pembagian besar',lagu:'karang',lv:[
  {aw:AW('Kuni|kuda nil|#a58cc2|#e6d5f2|bulat|taring|anting|#f59a2c'),j:'bagi10',g:['bagipul','bagipul','bagipul2','bagipul2'],q:4,t:'Membagi kantong dan koin',k:'Hartanya besar! Bagi kantongnya dulu, baru koinnya.'},
  {aw:AW('Hiuna|hiu kecil|#6ea3bd|#e9f5f7|sirip|tawa|bandana|#d23b30'),j:'meriam',g:['ratus:pandu','ratus:sendiri'],q:4,t:'Bersusun ratusan',k:'Angkanya sampai ratusan, caranya tetap sama!'},
  {aw:AW('Bubu|buaya|#4f9a5a|#d6efb2|atas|gigi|topi|#2767b8|titik'),j:'gali',g:['bagipul','bagipul2','ratus'],q:5,t:'Harta di sela karang',k:'Pakai kertas coretan untuk menghitung, lalu gali!'},
  {aw:AW('Bunta|ikan buntal|#f3c64a|#fff6d8|duri|lebar|kaca|#7b4bb5'),j:'botol',g:['kali','kali','bagi','tafsir','kali'],q:5,t:'Surat cerita campuran',k:'Dikali atau dibagi? Baca suratnya baik-baik!'},
  {aw:AW('Lulu|lumba-lumba|#5aa9d6|#e4f5fb|sirip|lebar|kelasi|#d23b30'),j:'bos',g:['ratus:sendiri','bagipul','ratus2:pandu','sisa','ratus2:sendiri','bagipul2'],q:6,t:'Hiu Gigi Emas',b:'Hiu Gigi Emas',k:'Hiu Gigi Emas menyimpan potongan peta di sela giginya!'}]},
 {n:'Pulau Pelangi',t:'Perkalian dua angka dengan dua angka',lagu:'pelangi',lv:[
  {aw:AW('Kambi|kambing|#f3ead8|#fff|tanduk|kucing|bandana|#1f8a68'),j:'petak',g:['dua1'],q:3,t:'Ladang harta empat petak',k:'Ladang ini terlalu besar. Kita bagi jadi empat petak, yuk!'},
  {aw:AW('Leo|singa|#f2b44c|#fff1d0|duri|kucing|topi|#d23b30'),j:'meriam',g:['dua1:pandu'],q:3,t:'Bersusun dua baris, dipandu',k:'Empat petak tadi bisa ditulis bersusun. Aku pandu, ya!'},
  {aw:AW('Zeze|zebra|#f7f7f2|#d9d9e2|panjang|moncong|kaca|#e0558e|loreng'),j:'gali',g:['simpan','bagipul2','sisa','ratus','simpan'],q:5,t:'Harta campuran',k:'Semua jenis soal terkubur di sini. Siap?'},
  {aw:AW('Jera|jerapah|#f4c552|#fff3d0|tanduk|lebar|anting|#2767b8|titik'),j:'meriam',g:['dua1:sendiri','dua1:sendiri','dua2:sendiri'],q:3,t:'Bersusun dua baris, sendiri',k:'Isi sendiri baris pertama, baris kedua, lalu jumlahkan!'},
  {aw:AW('Nagi|naga laut|#35b0a2|#c9f2e4|duri|gigi|tambal|#d23b30'),j:'bos',g:['simpan:sendiri','sisa','dua1:pandu','ratus2:sendiri','bagipul2','dua1:sendiri','dua2:sendiri'],q:7,t:'Ratu Gurita, penjaga harta',b:'Ratu Gurita',k:'Ini penjaga terakhir, Kapten. Potongan peta terakhir ada padanya!'}]}
];
const AWAK=LAUT.flatMap((l,i)=>l.lv.map((v,j)=>({...v.aw,i,j,id:i*5+j})));
const JENIS={kemudi:['Pegang Kemudi','Ketuk gerbang yang benar. Tidak ada batas waktu.'],tukar:['Gudang Koin','Hitung koin, lalu tukar setiap 10 koin jadi 1 kantong.'],meriam:['Perang Jeli','Selesaikan soalnya untuk menembakkan jeli.'],gali:['Gali Harta','Hitung dulu, lalu gali di angka jawabannya.'],
 bagi:['Bagi Harta','Kira-kira berapa? Coba bagikan, lalu perbaiki.'],bagi10:['Bagi Harta Besar','Kantong berisi 10 koin. Kantong boleh dibuka.'],botol:['Surat Botol','Baca surat, pilih kalimat matematika, lalu hitung.'],petak:['Ladang Harta','Hitung tiap petak, lalu jumlahkan.'],bos:['Penguasa Laut','Campuran soal di laut ini.']};
const PIAGAM=['Karang Merah','Pohon Besar','Batu Petir','Sarang Beo','Gua Karang','Kaki Pelangi'];
const SET=[
 ['Penghuni laut','🐋 Paus biru|🦑 Cumi-cumi|🐡 Ikan buntal|🦐 Udang|🦞 Lobster|🐚 Kerang|🪼 Ubur-ubur|🦭 Anjing laut'],
 ['Kapal di dunia','⛵ Perahu layar|🚤 Kapal cepat|🛶 Kano|⛴️ Kapal feri|🛳️ Kapal pesiar|🚢 Kapal barang|🛟 Ban pelampung|🪝 Kait kapal'],
 ['Harta karun','💎 Berlian|👑 Mahkota raja|💍 Cincin|📿 Kalung|🏺 Guci kuno|🗿 Patung batu|🪙 Koin emas|🔱 Trisula'],
 ['Alat penjelajah','🧭 Kompas|🔭 Teropong bintang|🗺️ Peta|🔦 Senter|🪓 Kapak|🎒 Ransel|⛺ Tenda|🕯️ Lilin'],
 ['Bekal kapten','🥥 Kelapa|🍌 Pisang|🍍 Nanas|🍞 Roti|🧀 Keju|🍯 Madu|🍤 Udang goreng|🧃 Jus'],
 ['Langit di laut','🌅 Matahari terbit|🌊 Ombak besar|🌪️ Angin puting beliung|⚡ Kilat|🌠 Bintang jatuh|🌕 Bulan purnama|🏝️ Pulau kecil|🌋 Gunung api']
].map(([n,s])=>({n,it:s.split('|').map(x=>{const k=x.indexOf(' ');return {e:x.slice(0,k),n:x.slice(k+1)}})}));
const STIK=SET.flatMap((s,i)=>s.it.map((x,j)=>({...x,set:i,id:i*8+j})));
const PIALA=['🥉','🥈','🥇','🏅','🎖️','🏆'];
const MISI=[
 {id:'benar',ic:'🎯',n:20,t:'Jawab 20 langkah dengan benar'},
 {id:'henti',ic:'⚓',n:2,t:'Selesaikan 2 perhentian'},
 {id:'susun',ic:'🧱',n:3,t:'Selesaikan 3 perkalian bersusun'},
 {id:'bagi',ic:'💰',n:4,t:'Selesaikan 4 soal pembagian'},
 {id:'harian',ic:'🗝️',n:1,t:'Buka Peti Hari Ini'},
 {id:'lepas',ic:'🌊',n:1,t:'Berlayar di Laut Lepas satu kali'},
 {id:'latih',ic:'💪',n:1,t:'Selesaikan satu Latihan Kapten'},
 {id:'bintang',ic:'⭐',n:3,t:'Dapatkan 3 bintang di satu perhentian',max:1}];
const PANGKAT=[[0,'Awak Baru'],[8,'Juru Mudi'],[20,'Mualim'],[38,'Kapten'],[58,'Laksamana'],[80,'Raja Samudra']];
// kemampuan: kunci|nama|contoh kunci pembuat soal
const MAMPU=[['kali','Perkalian dan puluhan','puluhan'],['tanpa','Bersusun tanpa menyimpan','tanpa'],['simpan','Bersusun dengan menyimpan','simpan'],['ratus','Bersusun ratusan','ratus'],['dua','Dua angka × dua angka','dua1'],['bagi','Pembagian','bagi'],['sisa','Pembagian bersisa','sisa'],['bagipul','Pembagian bilangan besar','bagipul'],['cerita','Soal cerita','']];
