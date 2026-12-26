// Jadwal Kota Jakarta (WIB) per tanggal: imsak, subuh, dzuhur, ashar, maghrib, isya.
// Sumber: jadwalsholatindonesia.com (data myQuran, rujukan Kemenag RI), diperiksa ulang dengan hisab sudut 20°/18°.
const JADWAL_AWAL='2027-02-08';
const JADWAL=`04:29 04:39 12:10 15:27 18:20 19:31
04:29 04:39 12:10 15:26 18:20 19:31
04:29 04:39 12:10 15:26 18:20 19:31
04:29 04:39 12:10 15:25 18:20 19:31
04:30 04:40 12:10 15:25 18:20 19:30
04:30 04:40 12:10 15:24 18:19 19:30
04:30 04:40 12:10 15:24 18:19 19:30
04:31 04:41 12:10 15:23 18:19 19:29
04:31 04:41 12:10 15:22 18:19 19:29
04:31 04:41 12:10 15:22 18:19 19:29
04:31 04:41 12:10 15:21 18:18 19:28
04:31 04:41 12:10 15:20 18:18 19:28
04:32 04:42 12:10 15:20 18:18 19:28
04:32 04:42 12:10 15:19 18:17 19:27
04:32 04:42 12:10 15:18 18:17 19:27
04:32 04:42 12:10 15:17 18:17 19:27
04:32 04:42 12:09 15:17 18:17 19:26
04:32 04:42 12:09 15:16 18:16 19:26
04:32 04:42 12:09 15:15 18:16 19:25
04:33 04:43 12:09 15:14 18:16 19:25
04:33 04:43 12:09 15:13 18:15 19:25
04:33 04:43 12:09 15:12 18:15 19:24
04:33 04:43 12:08 15:11 18:15 19:24
04:33 04:43 12:08 15:10 18:14 19:23
04:33 04:43 12:08 15:09 18:14 19:23
04:33 04:43 12:08 15:08 18:13 19:22
04:33 04:43 12:08 15:08 18:13 19:22
04:33 04:43 12:07 15:09 18:13 19:21
04:33 04:43 12:07 15:09 18:12 19:21
04:33 04:43 12:07 15:09 18:12 19:20
04:33 04:43 12:07 15:10 18:11 19:20`.split('\n').map(r=>r.split(' '));
const WAKTU=['imsak','subuh','dzuhur','ashar','maghrib','isya'],NWAKTU={imsak:'Imsak',subuh:'Subuh',dzuhur:'Dzuhur',ashar:'Ashar',maghrib:'Maghrib',isya:'Isya'};

// Agenda harian. w: waktu paling awal boleh dicentang pada hari itu
const AGENDA=[
 {id:'sahur',n:'Sahur dan niat',ic:'🍚',c:'#ff8a5c',w:null,jam:'imsak',pre:'sebelum '},
 {id:'subuh',n:'Sholat Subuh',ic:'🌅',c:'#f2b01e',w:'subuh'},
 {id:'mengaji',n:'Mengaji',ic:'📖',c:'#2fae7a',w:null,ket:'kapan saja'},
 {id:'dzuhur',n:'Sholat Dzuhur',ic:'☀️',c:'#2f9bd6',w:'dzuhur'},
 {id:'baik',n:'Misi kebaikan',ic:'💛',c:'#e8638c',w:null,ket:'kapan saja'},
 {id:'ashar',n:'Sholat Ashar',ic:'🌤️',c:'#ff8a5c',w:'ashar'},
 {id:'buka',n:'Doa berbuka',ic:'🥤',c:'#e8638c',w:'maghrib'},
 {id:'maghrib',n:'Sholat Maghrib',ic:'🌇',c:'#8a6be0',w:'maghrib'},
 {id:'isya',n:'Sholat Isya',ic:'🌙',c:'#2f9bd6',w:'isya'},
 {id:'tarawih',n:'Sholat Tarawih',ic:'🕌',c:'#2fae7a',w:'isya'}
];
const TAKBIR={id:'tarawih',n:'Malam takbiran',ic:'🥁',c:'#2fae7a',w:'maghrib'};
const SHOLAT=['subuh','dzuhur','ashar','maghrib','isya'];
const PUASA={
 dzuhur:{n:'Sampai Dzuhur',s:'Belajar setengah hari',ic:'🌤️',w:'dzuhur'},
 ashar:{n:'Sampai Ashar',s:'Sedikit lebih lama',ic:'⛅',w:'ashar'},
 penuh:{n:'Sampai Maghrib',s:'Satu hari penuh',ic:'🌇',w:'maghrib'}};
const HASIL={penuh:['🌇','Puasa sampai Maghrib'],ashar:['⛅','Puasa sampai Ashar'],dzuhur:['🌤️','Puasa sampai Dzuhur'],sebagian:['🌱','Puasa sebagian hari'],istirahat:['🛌','Istirahat, tidak puasa']};

// 30 stiker: [gambar, nama, warna]
const STIKER=[['🌙','Bulan Sabit','#5b63c9'],['🏮','Lentera','#e0553f'],['🍚','Nasi Sahur','#2fae7a'],['⭐','Bintang Subuh','#2f7fc4'],['📖','Mushaf','#1f8f63'],['🥥','Es Kelapa','#3aa7b8'],['🕌','Masjid','#7a5bd0'],['🥁','Bedug','#c9682c'],['🐱','Kucing Masjid','#e08a2c'],['🍉','Semangka Segar','#d94f6c'],
['🤲','Doa','#4a78c9'],['🌴','Pohon Kurma','#2c9a55'],['🍌','Kolak Pisang','#d69a16'],['🕊️','Merpati','#5a94c4'],['💛','Sedekah','#d65f8e'],['🌅','Fajar','#e0703a'],['📜','Nuzulul Quran','#a5722c'],['🍊','Jeruk Manis','#e58a1a'],['🌧️','Hujan Berkah','#4b86b8'],['🧕','Teman Tarawih','#8a5fc2'],
['✨','Malam Istimewa','#3f4aa8'],['🍲','Sup Hangat','#c95f3a'],['🌻','Bunga Sabar','#c79312'],['🚲','Ngabuburit','#2f9aa0'],['🌌','Malam Seribu Bulan','#4a3f9c'],['🎁','Berbagi','#cf4f7f'],['🌠','Harapan','#3566b0'],['🌾','Zakat Fitrah','#a88420'],['🎆','Malam Takbiran','#9c4fb8'],['👑','Juara Sabar','#d99a10']];

const KEBAIKAN=['Bantu menata meja untuk berbuka.','Ucapkan terima kasih kepada orang yang menyiapkan sahur.','Bereskan tempat tidurmu tanpa diminta.','Senyum dan ucapkan salam kepada tetangga.','Sisihkan sebagian uang jajan untuk sedekah.','Bagikan makanan berbuka kepada seseorang, bersama orang tua.','Bacakan cerita untuk adik, teman, atau boneka kesayangan.','Cuci gelas yang kamu pakai saat berbuka.','Telepon atau temui kakek, nenek, atau saudara.','Rapikan sandal dan sepatu di depan rumah.',
'Siram tanaman pada sore hari.','Minta maaf lebih dulu kalau ada yang tersinggung.','Bantu melipat pakaian atau mukena dan sarung.','Beri air atau makanan untuk kucing atau burung.','Pujilah satu orang di rumah dengan tulus.','Rapikan buku dan mainanmu.','Baca Al-Qur’an bersama keluarga hari ini.','Buang sampah yang kamu lihat pada tempatnya.','Pijat pundak Ayah atau Ibu selama lima menit.','Pilih satu mainan atau buku layak pakai untuk diberikan.',
'Matikan lampu dan keran yang tidak dipakai.','Bantu membawa belanjaan.','Tahan marah hari ini. Tarik napas tiga kali.','Tulis surat kecil yang berisi terima kasih.','Doakan teman yang sedang sakit.','Buat kartu Lebaran untuk seseorang.','Bantu menyapu ruang keluarga.','Ikut orang tua menyiapkan zakat fitrah.','Siapkan baju Lebaranmu sendiri dengan rapi.','Ucapkan maaf dan terima kasih kepada semua orang di rumah.'];

// Tips. Rujukan utama: Ikatan Dokter Anak Indonesia (IDAI) dan dokter spesialis anak, lihat SUMBER
const TIPS={
 sahur:{n:'Sahur',ic:'🍚',l:[
  ['🍠','Pilih makanan yang lama dicerna','Nasi, nasi merah, ubi, atau oatmeal memberi tenaga pelan-pelan, jadi kamu tidak cepat lapar.'],
  ['🥚','Tambah lauk, sayur, dan buah','Telur, ikan, ayam, tahu, atau tempe membantu tubuhmu kuat. Sayur dan buah punya serat.'],
  ['⏰','Sahur mendekati imsak','Sahur adalah bekal terakhirmu. Makan mendekati imsak, tetapi jangan sampai terburu-buru.'],
  ['💧','Minum air putih','Minum air putih saat sahur. Teh manis dan minuman bersoda bukan pengganti air putih.']]},
 siang:{n:'Siang',ic:'☀️',l:[
  ['🪁','Main yang ringan','Menggambar, membaca, atau menyusun balok lebih hemat tenaga daripada berlari di bawah matahari.'],
  ['😴','Tidur siang sebentar','Kamu bangun lebih pagi untuk sahur. Tidur siang membuat badan segar lagi.'],
  ['🌳','Cari tempat teduh','Panas membuat badan kehilangan air. Pilih tempat yang teduh dan sejuk.'],
  ['🧘','Jaga hati juga','Puasa juga belajar sabar. Kalau kesal, tarik napas pelan dan bicara dengan lembut.']]},
 buka:{n:'Berbuka',ic:'🥤',l:[
  ['🌇','Segera berbuka saat Maghrib','Kalau sudah waktunya, langsung berbuka. Tidak perlu ditunda.'],
  ['🌴','Mulai dari kurma atau air','Nabi Muhammad SAW berbuka dengan kurma, atau air kalau tidak ada kurma.'],
  ['🐢','Makan pelan-pelan','Makan takjil dulu, sholat Maghrib, lalu makan malam. Perutmu perlu waktu.'],
  ['🍉','Pilih manis dari buah','Buah memberi tenaga dan air. Jangan terlalu banyak minuman yang sangat manis.']]},
 malam:{n:'Malam',ic:'🌙',l:[
  ['🥛','Bagi minummu jadi empat','Minum saat berbuka, saat makan malam, sebelum tidur, dan saat sahur.'],
  ['🛏️','Tidur lebih cepat','Anak tetap perlu tidur cukup. Kalau bangun untuk sahur, tidurlah lebih awal.'],
  ['🪥','Sikat gigi sebelum tidur','Setelah makan takjil yang manis, gigimu perlu dibersihkan.'],
  ['🕌','Tarawih semampumu','Kalau mengantuk, bilang kepada Ayah atau Ibu. Kamu boleh beristirahat.']]}
};
const TANDA=['Lemas sekali atau pusing','Pucat atau berkeringat dingin','Tangan dan kaki terasa dingin','Mual atau sakit perut','Bibir sangat kering dan jarang pipis'];

// Doa. Teks dicocokkan dari paling sedikit dua sumber, lihat SUMBER
const DOA=[
 {id:'niat',n:'Niat puasa Ramadan',ic:'🌙',k:'Dibaca malam hari, sesudah Maghrib sampai sebelum Subuh.',
  p:[['نَوَيْتُ','Nawaitu','Aku berniat'],['صَوْمَ غَدٍ','shauma ghadin','puasa esok hari'],['عَنْ أَدَاءِ فَرْضِ','‘an adā’i fardhi','untuk menunaikan kewajiban'],['شَهْرِ رَمَضَانَ','syahri Ramadhāna','bulan Ramadan'],['هٰذِهِ السَّنَةِ','hādzihis sanati','tahun ini'],['لِلّٰهِ تَعَالَى','lillāhi ta‘ālā','karena Allah Ta‘ala']],
  s:'Lafal yang umum diajarkan di Indonesia. Niat tempatnya di hati, lafal ini membantu mengingatnya.'},
 {id:'buka1',n:'Doa berbuka',ic:'💧',k:'Dibaca saat berbuka, setelah minum atau makan sedikit.',
  p:[['ذَهَبَ الظَّمَأُ','Dzahabazh zhama’u','Telah hilang rasa haus'],['وَابْتَلَّتِ الْعُرُوقُ','wabtallatil ‘urūqu','urat-urat telah basah'],['وَثَبَتَ الْأَجْرُ','wa tsabatal ajru','dan pahala telah tetap'],['إِنْ شَاءَ اللّٰهُ','in syā’allāh','insyaallah']],
  s:'HR. Abu Dawud, dari Ibnu Umar.'},
 {id:'buka2',n:'Doa berbuka yang lain',ic:'🤲',k:'Doa ini juga sering dibaca di rumah dan di sekolah.',
  p:[['اللّٰهُمَّ لَكَ صُمْتُ','Allāhumma laka shumtu','Ya Allah, untuk-Mu aku berpuasa'],['وَعَلَى رِزْقِكَ','wa ‘alā rizqika','dan dengan rezeki-Mu'],['أَفْطَرْتُ','afthartu','aku berbuka']],
  s:'HR. Abu Dawud, dari Mu‘adz bin Zuhrah.'},
 {id:'qadar',n:'Doa malam Lailatul Qadar',ic:'✨',k:'Dibaca pada sepuluh malam terakhir Ramadan.',
  p:[['اللّٰهُمَّ إِنَّكَ عَفُوٌّ','Allāhumma innaka ‘afuwwun','Ya Allah, Engkau Maha Pemaaf'],['تُحِبُّ الْعَفْوَ','tuhibbul ‘afwa','Engkau menyukai maaf'],['فَاعْفُ عَنِّي','fa‘fu ‘annī','maka maafkanlah aku']],
  s:'HR. Tirmidzi dan Ibnu Majah, dari Aisyah.'}
];

// Kuis: [soal, [benar, salah, salah], penjelasan]
const KUIS=[
['Kapan puasa dimulai setiap harinya?',['Saat masuk waktu Subuh','Saat matahari terbit','Saat bangun tidur'],'Puasa dimulai saat masuk waktu Subuh. Imsak, sekitar 10 menit sebelumnya, adalah pengingat untuk bersiap.'],
['Kapan waktu berbuka puasa?',['Saat Maghrib','Saat Ashar','Saat Isya'],'Kita berbuka ketika matahari terbenam, yaitu saat Maghrib.'],
['Apa nama makan sebelum Subuh saat berpuasa?',['Sahur','Takjil','Tarawih'],'Sahur adalah makan dan minum sebelum Subuh. Nabi bersabda bahwa pada sahur ada keberkahan.'],
['Sholat sunnah apa yang khusus ada pada malam Ramadan?',['Tarawih','Dhuha','Gerhana'],'Tarawih dikerjakan pada malam Ramadan setelah sholat Isya.'],
['Makanan apa yang dipakai Nabi untuk berbuka?',['Kurma','Keripik','Permen'],'Nabi berbuka dengan kurma. Kalau tidak ada, beliau berbuka dengan air.'],
['Kalau lupa lalu minum saat puasa, apa yang kamu lakukan?',['Berhenti minum, lalu lanjut puasa','Langsung makan siang','Menyembunyikannya'],'Orang yang makan atau minum karena lupa diminta menyempurnakan puasanya. Haditsnya ada di Bukhari dan Muslim.'],
['Ayat Al-Qur’an tentang kewajiban puasa ada di surat apa?',['Al-Baqarah ayat 183','Al-Fatihah ayat 1','Al-Ikhlas ayat 1'],'Al-Baqarah ayat 183 menjelaskan bahwa puasa diwajibkan agar kita bertakwa.'],
['Kitab suci apa yang diturunkan pada bulan Ramadan?',['Al-Qur’an','Zabur','Taurat'],'Al-Baqarah ayat 185 menyebut Ramadan sebagai bulan diturunkannya Al-Qur’an.'],
['Malam Lailatul Qadar lebih baik daripada berapa lama?',['Seribu bulan','Seribu jam','Seratus hari'],'Ini disebut dalam surat Al-Qadr ayat 3.'],
['Kapan kita mencari Lailatul Qadar?',['Sepuluh malam terakhir Ramadan','Malam pertama Syawal','Setiap malam Senin'],'Nabi menganjurkan mencarinya pada sepuluh malam terakhir, terutama malam ganjil.'],
['Apa itu imsak?',['Pengingat bahwa Subuh hampir tiba','Waktu berbuka','Nama makanan sahur'],'Imsak sekitar 10 menit sebelum Subuh. Gunanya supaya kita bersiap menyelesaikan sahur.'],
['Siapa yang boleh tidak berpuasa pada hari itu?',['Orang yang sakit','Orang yang sedang bosan','Orang yang ingin jajan'],'Al-Baqarah ayat 185 memberi keringanan bagi orang sakit dan orang dalam perjalanan. Orang dewasa menggantinya pada hari lain.'],
['Zakat apa yang dibayar menjelang Idulfitri?',['Zakat fitrah','Zakat emas','Zakat ternak'],'Zakat fitrah dibayar sebelum sholat Idulfitri.'],
['Berapa beras untuk zakat fitrah satu orang?',['Sekitar 2,5 kg','Sekitar 10 gram','Sekitar 25 kg'],'Ukurannya sekitar 2,5 kg atau 3,5 liter makanan pokok, menurut BAZNAS.'],
['Sebelum sholat Idulfitri, apa yang dianjurkan?',['Makan sedikit dulu','Berpuasa dulu','Tidur lagi'],'Nabi makan beberapa kurma sebelum berangkat sholat Idulfitri.'],
['Bulan apa yang datang setelah Ramadan?',['Syawal','Rajab','Muharram'],'Tanggal 1 Syawal adalah Hari Raya Idulfitri.'],
['Bulan apa yang datang sebelum Ramadan?',['Syakban','Syawal','Safar'],'Urutannya Rajab, Syakban, Ramadan, lalu Syawal.'],
['Kalau badanmu sangat lemas dan pusing, apa yang kamu lakukan?',['Bilang kepada orang dewasa dan berbuka','Diam saja','Berlari supaya lupa'],'Kesehatanmu penting. Berbuka karena sakit bukan kegagalan.'],
['Makanan sahur mana yang membuat kenyang lebih lama?',['Nasi, telur, dan sayur','Permen','Minuman bersoda'],'Karbohidrat, protein, dan serat dicerna lebih lambat, jadi tenaganya bertahan lebih lama.'],
['Kapan niat puasa Ramadan dibaca?',['Malam hari sampai sebelum Subuh','Siang hari','Saat berbuka saja'],'Waktunya sesudah Maghrib sampai sebelum Subuh.'],
['Temanmu sedang tidak berpuasa karena sakit. Sikapmu?',['Mendoakannya','Mengejeknya','Memaksanya berpuasa'],'Setiap orang punya keadaan yang berbeda. Doa dan sikap lembut adalah kebaikan.'],
['Adikmu menjatuhkan mainanmu saat kamu berpuasa. Sikap terbaik?',['Tarik napas dan bicara lembut','Berteriak','Membalas'],'Puasa juga melatih sabar dan menjaga ucapan.'],
['Apa sebutan kudapan untuk berbuka puasa di Indonesia?',['Takjil','Bekal','Sarapan'],'Contohnya kurma, kolak, dan es buah.'],
['Apa bacaan yang dikumandangkan pada malam Idulfitri?',['Takbir','Iqamah','Pantun'],'Takbir dikumandangkan sejak matahari terbenam pada hari terakhir Ramadan.'],
['Berapa lama puasa Ramadan?',['29 atau 30 hari','7 hari','40 hari'],'Bulan hijriah lamanya 29 atau 30 hari.'],
['Puasa sampai Maghrib di Jakarta kira-kira berapa jam?',['Hampir 14 jam','Sekitar 5 jam','Sekitar 20 jam'],'Dari Subuh sekitar 04.40 sampai Maghrib sekitar 18.20 ada hampir 14 jam.'],
['Kapan sebaiknya anak minum air putih saat Ramadan?',['Saat berbuka, makan malam, sebelum tidur, dan sahur','Hanya sekali saat sahur','Hanya saat haus sekali'],'Minum yang dibagi empat kali membantu badan tidak kekurangan air.'],
['Orang yang memberi makan untuk berbuka sedang melakukan apa?',['Berbagi kebaikan','Membatalkan puasa','Bermain'],'Berbagi makanan berbuka adalah kebaikan yang bisa kamu lakukan bersama keluarga.'],
['Hari apa yang dirayakan pada 1 Syawal?',['Idulfitri','Iduladha','Maulid Nabi'],'Kita merayakan Idulfitri setelah selesai berpuasa Ramadan.'],
['Apa yang sebaiknya dilakukan setelah minum dan makan takjil?',['Sholat Maghrib, lalu makan malam','Langsung makan sebanyak-banyaknya','Langsung tidur'],'Makan pelan-pelan supaya perut tidak kaget.']
];
// Batal atau tidak: [gambar, perbuatan, batal?, penjelasan]
const BATAL=[
['🥤','Minum es dengan sengaja pada siang hari',1,'Makan dan minum dengan sengaja membatalkan puasa.'],
['🙊','Makan biskuit karena benar-benar lupa',0,'Kalau lupa, puasanya tidak batal. Berhenti begitu ingat, lalu lanjutkan puasa.'],
['🚿','Mandi siang supaya segar',0,'Mandi boleh. Hati-hati, jangan sampai airnya tertelan.'],
['💦','Berkumur saat wudhu',0,'Berkumur boleh, asal tidak berlebihan dan airnya tidak ditelan.'],
['🍬','Makan permen dengan sengaja',1,'Permen juga makanan. Memakannya dengan sengaja membatalkan puasa.'],
['😢','Menangis karena sedih',0,'Menangis tidak membatalkan puasa.'],
['😪','Tidur siang',0,'Tidur siang boleh, bahkan membantu badan segar. Jangan lupa bangun untuk sholat.'],
['👄','Menelan ludah sendiri',0,'Menelan ludah sendiri tidak membatalkan puasa.'],
['🪥','Menyikat gigi tanpa menelan apa pun',0,'Boleh, asal pasta gigi dan airnya tidak tertelan. Paling aman menyikat gigi setelah sahur.'],
['🤢','Muntah tanpa disengaja',0,'Muntah yang tidak disengaja tidak membatalkan. Tetapi beri tahu orang dewasa, mungkin kamu sakit.'],
['🍪','Mengunyah dan menelan kue sedikit saja dengan sengaja',1,'Sedikit atau banyak, makan dengan sengaja membatalkan puasa.'],
['😠','Marah dan berkata kasar',0,'Puasanya tidak batal, tetapi pahalanya bisa berkurang. Yuk, minta maaf.'],
['📖','Membaca Al-Qur’an siang hari',0,'Tidak batal. Ini justru kebaikan yang dianjurkan pada bulan Ramadan.'],
['🤮','Memuntahkan makanan dengan sengaja',1,'Muntah dengan sengaja membatalkan puasa.']];
// Piring sahur: jenis kosong = kurang cocok
const PIRING={karbo:['Karbohidrat','🍚'],lauk:['Lauk','🥚'],sayur:['Sayur','🥦'],buah:['Buah','🍌'],air:['Air putih','💧']};
const MAKANAN=[['🍚','Nasi','karbo'],['🍠','Ubi rebus','karbo'],['🥔','Kentang','karbo'],['🌽','Jagung','karbo'],['🥚','Telur','lauk'],['🐟','Ikan','lauk'],['🍗','Ayam','lauk'],['🫘','Kacang','lauk'],['🥦','Brokoli','sayur'],['🥬','Sayur hijau','sayur'],['🥕','Wortel','sayur'],['🍌','Pisang','buah'],['🍊','Jeruk','buah'],['🍉','Semangka','buah'],['💧','Air putih','air'],
['🍬','Permen','','Permen cepat habis tenaganya. Nanti kamu cepat lapar.'],['🥤','Soda','','Minuman bersoda sangat manis. Air putih lebih baik untuk sahur.'],['🍟','Kentang goreng asin','','Makanan yang asin bisa membuatmu cepat haus.'],['🍭','Lolipop','','Simpan yang manis untuk sesudah berbuka, sedikit saja.'],['🍩','Donat manis','','Gulanya banyak. Tenaganya cepat naik, lalu cepat turun.']];
const SIAPAN=['Bilang kepada Ayah dan Ibu, kamu ingin belajar puasa sampai jam berapa','Pilih menu sahur dan berbuka kesukaanmu','Siapkan mukena atau sarung yang bersih','Coba tidur dan bangun lebih awal','Hafalkan doa berbuka'];
const SUMBER=[['Tahapan puasa anak dan tanda bahaya, IDAI','https://www.idai.or.id/artikel/seputar-kesehatan-anak/puasa-pada-anak-sehat-bertahap-dan-sesuai-usia'],['Pembagian minum dan gizi, dr. Afiffa Mardhotillah, Sp.A','https://www.metrotvnews.com/read/KZmCQvRQ-anak-mulai-belajar-puasa-ini-panduan-penuhi-gizinya-menurut-dokter'],['Jadwal Jakarta, rujukan Kemenag RI','https://jadwalsholatindonesia.com/imsakiyah/jakarta/'],['Perkiraan awal Ramadan dan Idulfitri, ANTARA','https://www.antaranews.com/berita/5921143/kapan-awal-puasa-2027-ini-perkiraan-pemerintah-dan-muhammadiyah'],['Lafal niat puasa, detikJatim','https://www.detik.com/jatim/berita/d-7821776/6-niat-puasa-ramadhan-dan-waktu-membacanya'],['Doa berbuka, detikJabar','https://www.detik.com/jabar/berita/d-7237847/doa-berbuka-puasa-sesuai-tuntunan-rasulullah'],['Doa Lailatul Qadar, detikJogja','https://www.detik.com/jogja/berita/d-7272196/bacaan-allahumma-innaka-afuwwun-bisa-diamalkan-saat-lailatul-qadar'],['Yang membatalkan puasa, detikHikmah','https://www.detik.com/hikmah/khazanah/d-6626040/8-hal-yang-membatalkan-puasa-apa-saja'],['Yang tidak membatalkan puasa, detikJogja','https://www.detik.com/jogja/berita/d-7250290/apa-saja-8-hal-yang-tidak-membatalkan-puasa-awas-terkecoh'],['Zakat fitrah, CNN Indonesia','https://www.cnnindonesia.com/gaya-hidup/20200513195817-284-503100/zakat-fitrah-hukum-niat-dan-tata-cara']];
// Hiasan kampung: [bintang yang dibutuhkan, nama]
const HIASAN=[[10,'Lampu warna-warni'],[25,'Bunga di halaman'],[45,'Kucing kampung'],[70,'Gerobak takjil'],[100,'Pohon kurma'],[135,'Bedug besar'],[170,'Bendera segitiga'],[210,'Tikar dan hidangan'],[250,'Lentera menara'],[300,'Layang-layang'],[350,'Ketupat gantung'],[400,'Kembang api malam']];
