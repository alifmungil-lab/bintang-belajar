// Tokoh cerita: gambar, nama, ukuran di panggung
const TOKOH={
 ibu:['k2 h:toska b:ungu','Ibu',1],ayah:['k2 pendek kumis b:biru','Ayah',1.04],bima:['k2 poni b:kuning','Bima',.74],kakak:['k2 h:pink b:toska','Kak Hana',.95],
 nenek:['k2 h:ungu kacamata b:pink','Nenek',.95],kakek:['k2 uban peci kumis jenggot b:hijau','Kakek',1],guru:['k3 h:biru kacamata b:hijau','Bu Ratna',1.02],ustaz:['k3 peci jenggot b:putih','Ustaz Farid',1.04],
 naya:['k3 h:kuning b:jingga','Naya',.84],salma:['k1 bob kacamata b:pink','Salma',.84],rafi:['k3 cepak b:merah','Rafi',.84],dimas:['k2 ikal b:hijau','Dimas',.84],pakhasan:['k3 uban botak kumis kacamata b:biru','Pak Hasan',1],butini:['k2 h:jingga b:toska','Bu Tini',1]};
const WAJAH=['k2 pendek','k2 kuncir','k2 h:toska','k3 ikal','k1 bob','k3 h:pink','k2 pendek peci','k3 kepang'];
const BAJU=['biru','merah','hijau','ungu','jingga','pink','toska','putih'];
// Tempat: nama, latar lencana, potongan gambar [x,y,lebar], posisi lencana lanskap dan potret, suasana musik
const TEMPAT=[
 {n:'Di Rumah',l:'rumah',c:[400,250,330],x:[250,128],p:[190,150],mood:'rumah'},
 {n:'Meja Makan',l:'makan',c:[470,60,330],x:[482,118],p:[510,130],mood:'rumah'},
 {n:'Di Sekolah',l:'kelas',c:[455,80,290],x:[712,118],p:[190,362],mood:'sekolah'},
 {n:'Di Masjid',l:'masjid',c:[570,60,330],x:[940,128],p:[510,342],mood:'teduh'},
 {n:'Tetangga & Tamu',l:'gang',c:[90,150,370],x:[150,330],p:[190,574],mood:'sekolah'},
 {n:'Jalan & Alam',l:'lapangan',c:[760,250,370],x:[392,350],p:[510,554],mood:'alam'},
 {n:'Bersih & Tidur',l:'kamar',c:[60,230,380],x:[798,350],p:[190,786],mood:'teduh'},
 {n:'Menjaga Lisan',l:'rumah',c:[90,110,300],x:[1040,330],p:[510,766],mood:'alam'}];
const GELAR=[[0,'Benih Kebaikan'],[4,'Tunas Kecil'],[9,'Daun Muda'],[15,'Dahan Kuat'],[22,'Pohon Rindang'],[32,'Pohon Berbunga']];
const SSET=[
 {n:'Bunga Kebun',c:'#dff3e4',it:['Melati','Mawar','Matahari','Kamboja','Anggrek','Teratai','Kembang Sepatu','Tulip']},
 {n:'Kupu-Kupu',c:'#fde9ef',it:['Langit','Senja','Mentari','Daun','Anggur','Koral','Malam','Permen']},
 {n:'Burung Kampung',c:'#e2effb',it:['Pipit','Kenari','Merpati','Nuri','Gelatik','Parkit','Kutilang','Merak Kecil']},
 {n:'Buah Segar',c:'#fff1cf',it:['Jeruk','Apel','Mangga','Semangka','Anggur','Stroberi','Nanas','Pisang']},
 {n:'Kucing Kampung',c:'#ece6fa',it:['Oyen','Mochi','Abu','Kopi','Susu','Tompel','Madu','Hitam']},
 {n:'Lentera',c:'#fce6d4',it:['Lentera Jingga','Lentera Bintang','Lentera Hijau','Lentera Bulan','Lentera Biru','Lentera Kejora','Lentera Ungu','Lentera Sabit']}];
const _k2=[['#5aa9e6','#cfe8fb'],['#f28a5a','#ffd95c'],['#ffc02e','#fff0b8'],['#4aa55a','#c8e86a'],['#8a5cc9','#e0c8f7'],['#ef6a6a','#ffd0c4'],['#3b4a7a','#9fb4e8'],['#f2789f','#9fe0e0']];
const _b=[['#a5713a','#f1dcb8',0],['#ffc933','#fff3bf',0],['#e8edf2','#ffffff',0],['#e2483d','#ffc94d',1],['#7f9bb3','#f2c9b8',0],['#5cb85a','#ffe58a',1],['#8a7a4a','#ffe9a0',1],['#2f8fa8','#7fd8b8',3]];
const _k=['#f2912f','#f3ece2','#98a1ab','#7a5236','#fbf6ea','#c9a27a','#e8b04a','#45414f'],_l=['#f28a5a','#d9637f','#3f9c6c','#4b6fc4','#3b83d9','#f0a02e','#8a5cc9','#2f8f86'];
const S2=i=>svg('0 0 200 200',i);
const STIK=SSET.flatMap((s,i)=>s.it.map((n,j)=>({id:i*8+j,set:i,n,g:[()=>S2(`<path d="M100 112V196M100 170Q70 168 60 146Q92 142 100 170Z" stroke="#3f9a4f" stroke-width="8" fill="#4aa55a" stroke-linecap="round"/><g transform="translate(100 84)">${BUNGA[j]()}</g>`),()=>S2(kupu(..._k2[j])),()=>S2(burung(..._b[j])),()=>S2(BUAH[j]),()=>hewan('kucing',{c:_k[j],m:j%2?'biasa':'tawa'}),()=>S2(lentera(_l[j],j))][i]})));
const PIALA=['🥉','🥈','🥇','🏅','🎖️','🏆'];
const MISI=[{id:'cerita',ic:'📖',n:1,t:'Selesaikan 1 cerita'},{id:'kata',ic:'💬',n:1,t:'Main Kata Ajaib satu kali'},{id:'susun',ic:'🔢',n:1,t:'Main Susun Langkah satu kali'},{id:'pilah',ic:'🌤️',n:1,t:'Main Pilah Sikap satu kali'},
 {id:'nyata',ic:'🏡',n:1,t:'Lakukan 1 tantangan di rumah'},{id:'tepat',ic:'🌸',n:3,t:'Pilih sikap terbaik 3 kali tanpa mengulang'},{id:'dalil',ic:'💎',n:1,t:'Baca ulang 1 mutiara di Koleksi'}];
// Kata Ajaib: [keadaan, ucapan tepat, dua ucapan lain]
const KATA=[
 ['Kamu ingin meminta Kakak mengambilkan buku di rak yang tinggi.','“Kak, tolong ambilkan buku itu, ya.”','“Cepat ambilkan buku itu!”','“Permisi, bukunya tinggi.”'],
 ['Paman memberimu buku cerita.','“Terima kasih, Paman. Jazakallahu khairan.”','“Kok bukan mainan?”','“Taruh saja di situ.”'],
 ['Kamu tidak sengaja menginjak kaki Rafi.','“Maaf, Rafi. Sakit, tidak?”','“Kakimu menghalangi jalan.”','“Yarhamukallah.”'],
 ['Kamu harus lewat di depan orang tua yang sedang duduk.','“Permisi, Pak, Bu.”','“Awas, aku mau lewat!”','“Terima kasih kembali.”'],
 ['Bu Ratna mengucapkan, “Assalamualaikum.”','“Waalaikumussalam warahmatullahi wabarakatuh.”','“Halo juga, Bu!”','“Alhamdulillah.”'],
 ['Kamu akan mulai makan.','“Bismillah.”','“Astaghfirullah.”','“Waalaikumussalam.”'],
 ['Kamu selesai minum air yang segar.','“Alhamdulillah.”','“Bismillah.”','“Innalillahi.”'],
 ['Dimas bersin dan mengucapkan, “Alhamdulillah.”','“Yarhamukallah.”','“Iih, bersin!”','“Insyaallah.”'],
 ['Naya menjawab bersinmu dengan “Yarhamukallah”.','“Yahdikumullahu wa yushlihu balakum.”','“Waalaikumussalam.”','“Sampai jumpa.”'],
 ['Salma bertanya, “Besok bisa datang ke rumahku?” Kamu berniat datang.','“Insyaallah, aku akan datang.”','“Lihat saja nanti.”','“Subhanallah.”'],
 ['Kamu melihat pemandangan gunung yang sangat indah.','“Masyaallah, indah sekali!”','“Ah, biasa saja.”','“Yarhamukallah.”'],
 ['Kamu sadar telah berkata kasar.','“Astaghfirullah. Maafkan aku.”','“Aku memang begini.”','“Alhamdulillah.”'],
 ['Kamu mendengar kabar bahwa kakek temanmu meninggal dunia.','“Innalillahi wa inna ilaihi raji’un.”','“Masyaallah.”','“Selamat, ya.”'],
 ['Temanmu menang lomba, sedangkan kamu kalah.','“Selamat, ya! Kamu hebat.”','“Ah, kamu cuma beruntung.”','“Lombanya tidak seru.”'],
 ['Kamu akan pulang dari rumah Naya.','“Aku pulang dulu, ya. Terima kasih. Assalamualaikum.”','“Bosan, ah. Aku pulang!”','Pergi tanpa berkata apa-apa'],
 ['Ibu berkata, “Terima kasih sudah membantu.”','“Sama-sama, Bu.”','“Mana upahnya?”','“Permisi, Bu.”'],
 ['Kamu ingin meminjam pensil warna Dimas.','“Dimas, boleh aku pinjam pensil warnamu?”','“Pensilmu aku ambil, ya!”','“Pensilmu sudah pendek.”'],
 ['Rafi sedih karena kucingnya hilang.','“Aku ikut sedih. Ayo kita cari bersama.”','“Kan bisa beli yang baru.”','“Salahmu sendiri.”'],
 ['Kakak penjual memberimu kembalian terlalu banyak.','“Maaf, Kak, kembaliannya lebih.”','Diam, lalu cepat pergi','“Besok aku datang lagi!”'],
 ['Salma menawarkan kue, tetapi kamu sudah kenyang.','“Terima kasih, aku sudah kenyang.”','“Tidak mau, ah!”','“Kuenya kelihatan aneh.”']];
// Susun Langkah: [judul, langkah berurutan]
const LANGKAH=[
 ['Bertamu ke rumah teman','Meminta izin kepada orang tua','Mengetuk pintu dan memberi salam','Masuk setelah dipersilakan','Berpamitan sebelum pulang'],
 ['Adab makan','Mencuci tangan','Membaca basmalah','Makan dengan tangan kanan','Membaca alhamdulillah'],
 ['Sebelum tidur','Menyikat gigi','Berwudu','Berbaring miring ke kanan','Membaca doa tidur'],
 ['Pergi ke masjid','Memakai baju yang bersih','Berjalan dengan tenang','Melepas sandal dan menatanya','Masuk dengan kaki kanan'],
 ['Kalau berbuat salah','Mengakui kesalahan','Meminta maaf dengan tulus','Memperbaiki yang rusak','Berusaha tidak mengulanginya'],
 ['Meminjam barang','Meminta izin pemiliknya','Memakainya dengan hati-hati','Mengembalikannya','Mengucapkan terima kasih'],
 ['Kalau bersin','Menutup hidung dan mulut','Mengucapkan “Alhamdulillah”','Teman menjawab “Yarhamukallah”','Membalas “Yahdikumullahu wa yushlihu balakum”'],
 ['Kalau merasa marah','Diam dan menarik napas','Membaca ta’awuz','Duduk atau berwudu','Berbicara setelah tenang'],
 ['Pagi hari sebelum sekolah','Membaca doa bangun tidur','Berwudu dan salat Subuh','Mandi dan sarapan','Berpamitan dan mencium tangan orang tua'],
 ['Masuk kamar mandi','Membaca doa','Masuk dengan kaki kiri','Menyiram sampai bersih','Keluar dengan kaki kanan']];
// Pilah Sikap: [sikap, 1 sudah baik / 0 belum baik, alasan]
const SIKAP=[
 ['Menyimpan sampah di saku sampai menemukan tempat sampah.',1,'Jalan tetap bersih walaupun tempat sampahnya jauh.'],['Memotong pembicaraan orang tua karena ceritaku seru.',0,'Tunggu ada jeda, lalu ucapkan permisi.'],['Mengucapkan salam saat masuk kelas.',1,'Salam adalah doa untuk teman dan guru.'],['Makan sambil berlari-lari.',0,'Makan sambil duduk lebih sopan dan tidak membuat tersedak.'],
 ['Memberikan tempat duduk kepada nenek di bus.',1,'Kita menghormati yang lebih tua.'],['Membuka tas teman tanpa izin.',0,'Tas teman adalah barang pribadi. Minta izin dulu.'],['Mengantre walaupun sedang terburu-buru.',1,'Mengantre berarti menghargai hak orang lain.'],['Menertawakan teman yang terjatuh.',0,'Bantu ia berdiri dan tanyakan apakah sakit.'],
 ['Mengetuk pintu kamar orang tua sebelum masuk.',1,'Meminta izin menjaga hal pribadi orang lain.'],['Mengatakan sudah gosok gigi, padahal belum.',0,'Berkata jujur, lalu sikatlah gigimu.'],['Menunjuk orang yang berbeda sambil berbisik.',0,'Ia bisa merasa sedih. Sapa saja dengan senyum.'],['Mengembalikan mainan ke tempatnya setelah bermain.',1,'Rumah rapi dan mainan tidak hilang.'],
 ['Mengucapkan terima kasih kepada petugas kebersihan.',1,'Setiap orang yang membantu kita patut dihargai.'],['Mengambil jajan di warung dan membayarnya nanti tanpa bilang.',0,'Barang yang belum dibayar harus seizin penjualnya.'],['Membiarkan teman bermain giliran terlebih dahulu.',1,'Bergiliran membuat permainan menyenangkan.'],['Melempar batu ke arah burung.',0,'Hewan juga bisa kesakitan.'],
 ['Mendengarkan sampai orang selesai bicara.',1,'Mendengarkan adalah tanda menghormati.'],['Membalas chat orang asing dengan alamat rumah.',0,'Alamat rumah harus dirahasiakan. Beri tahu orang tuamu.'],['Menyisakan makanan karena mengambil terlalu banyak.',0,'Ambil sedikit dulu. Kalau kurang, boleh menambah.'],['Mendoakan teman yang sedang sakit.',1,'Doa adalah hadiah yang indah.'],
 ['Menata sandal di teras masjid.',1,'Jalan masuk jadi rapi dan aman.'],['Berteriak memanggil teman di dalam masjid.',0,'Di masjid kita berbicara pelan.'],['Menutup mulut saat menguap.',1,'Menutup mulut saat menguap itu sopan.'],['Menyebarkan rahasia teman supaya semua tertawa.',0,'Menjaga nama baik teman adalah tanda sahabat sejati.'],
 ['Bercerita kepada orang tua ketika ada yang membuatku takut.',1,'Orang tua dan guru siap melindungimu.'],['Membanting pintu saat marah.',0,'Tarik napas dan ceritakan perasaanmu.'],['Mematikan lampu kamar saat keluar.',1,'Kita hemat dan tidak berlebihan.'],['Memilih teman hanya dari baju dan mainannya.',0,'Hati yang baik lebih penting daripada barang.']];
