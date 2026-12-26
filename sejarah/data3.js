// Siapa Aku (petunjuk dari sulit ke mudah), stiker, misi, gelar, dan catatan sumber untuk orang tua.
const AKU=[
 ['Abu Bakar r.a.','khalifah',['Aku pedagang yang dermawan.','Julukanku Ash-Shiddiq.','Aku menemani Nabi saat hijrah.']],
 ['Umar bin Khattab r.a.','khalifah',['Aku tegas, tetapi hatiku lembut.','Pada masaku kalender Hijriah ditetapkan.','Diceritakan, aku memikul karung tepung sendiri.']],
 ['Utsman bin Affan r.a.','khalifah',['Aku pemalu dan dermawan.','Aku membeli sumur Raumah untuk semua orang.','Pada masaku mushaf disalin dan dikirim ke banyak kota.']],
 ['Ali bin Abi Thalib r.a.','khalifah',['Aku masuk Islam ketika masih anak-anak.','Aku menikah dengan Fatimah r.a.','Aku tidur di tempat tidur Nabi pada malam hijrah.']],
 ['Bilal bin Rabah r.a.','nabi',['Dahulu aku seorang budak.','Suaraku merdu.','Akulah yang mengumandangkan azan.']],
 ['Salman Al-Farisi r.a.','nabi',['Aku berasal dari Persia.','Aku punya ide cerdas untuk menjaga Madinah.','Aku mengusulkan menggali parit.']],
 ['Zaid bin Tsabit r.a.','nabi',['Aku penulis wahyu.','Aku masih muda dan sangat teliti.','Aku mengumpulkan ayat-ayat Al-Qur’an.']],
 ['Raja Najasyi','nabi',['Aku memimpin kerajaan di Afrika.','Aku raja yang adil.','Aku melindungi para sahabat yang menyeberangi Laut Merah.']],
 ['Al-Khawarizmi','tokoh',['Aku bekerja di Baghdad.','Aku ahli berhitung.','Kata algoritma berasal dari namaku.']],
 ['Al-Kindi','tokoh',['Aku menyukai banyak ilmu.','Aku menghitung huruf yang paling sering muncul.','Aku menulis cara memecahkan sandi.']],
 ['Ibnu Firnas','tokoh',['Aku tinggal di Kordoba.','Aku suka mengamati burung.','Menurut cerita, aku meluncur dengan sayap buatan.']],
 ['Ar-Razi','tokoh',['Aku memimpin rumah sakit.','Aku rajin mencatat keadaan pasien.','Aku menjelaskan perbedaan cacar dan campak.']],
 ['Al-Ijliyah','tokoh',['Aku bekerja di Aleppo.','Aku perempuan ahli alat bintang.','Aku membuat astrolab.']],
 ['Az-Zahrawi','tokoh',['Bukuku ada 30 jilid.','Aku menggambar sekitar 200 alat.','Aku ahli bedah.']],
 ['Ibnu Al-Haitsam','tokoh',['Aku berasal dari Basrah.','Aku selalu memeriksa dengan percobaan.','Aku menjelaskan bahwa cahaya masuk ke mata.']],
 ['Al-Biruni','tokoh',['Aku belajar bahasa Sanskerta.','Aku naik ke bukit untuk mengukur sesuatu.','Aku menghitung ukuran Bumi.']],
 ['Ibnu Sina','tokoh',['Aku lahir di dekat Bukhara.','Aku sudah menjadi dokter pada usia 18 tahun.','Bukuku berjudul Al-Qanun fi At-Tibb.']],
 ['Al-Idrisi','tokoh',['Aku bekerja untuk Raja Roger II.','Aku bertanya kepada para pelaut.','Aku membuat peta dengan selatan di atas.']],
 ['Al-Jazari','tokoh',['Aku seorang insinyur.','Bukuku menjelaskan 50 alat.','Aku membuat jam gajah.']],
 ['Ibnu An-Nafis','tokoh',['Aku kepala dokter di Mesir.','Aku mempelajari buku Ibnu Sina.','Aku menjelaskan perjalanan darah ke paru-paru.']],
 ['Ibnu Battutah','tokoh',['Aku berasal dari Maroko.','Aku mengembara hampir 30 tahun.','Aku pernah singgah di Aceh.']],
 ['Ulugh Beg','tokoh',['Aku penguasa Samarkand.','Aku membangun observatorium.','Aku mencatat lebih dari 1.000 bintang.']]
];
const MISI=[{id:'kisah',n:1,t:'Selesaikan 1 kisah',e:'📖',u:5},{id:'benar',n:8,t:'Jawab 8 soal dengan benar',e:'✅',u:5},{id:'dengar',n:4,t:'Dengarkan 4 halaman cerita',e:'🔊',u:5},{id:'siapa',n:1,t:'Main Siapa Aku',e:'🕵️',u:5},{id:'kuis',n:1,t:'Main Kuis Cahaya',e:'💡',u:5},{id:'kata',n:3,t:'Ketuk 3 kata sulit',e:'🔎',u:5}];
const GELAR=[[0,'Musafir Baru'],[5,'Pembawa Lentera'],[12,'Penjelajah Gurun'],[20,'Penjaga Kisah'],[30,'Pelajar Baitulhikmah'],[38,'Sahabat Ilmu'],[44,'Penerang Jalan']];
const SUMBER=[
 ['Kisah Nabi dan khalifah','Al-Qur’an (Al-Fil, Al-‘Alaq, At-Taubah 40), Sahih Bukhari (antara lain 3902, 3905, 4986, 4987, 2778), sirah Ibnu Hisyam dan Tarikh At-Tabari, serta ringkasan World History Encyclopedia.'],
 ['Zaman kejayaan','Smarthistory, Lumen Art History, Timeline of Baghdad, dan artikel tentang Masjid Umayyah, Al-Azhar, Al-Qarawiyyin, Süleymaniye, Demak, dan Malikussaleh.'],
 ['Tokoh dan penemu','MacTutor (Universitas St Andrews), jurnal Nature, PubMed Central, ORIAS Universitas Berkeley, Biographical Encyclopedia of Astronomers, dan Medievalists.net.']
];
const CATATAN=[
 'Kisah laba-laba dan merpati di Gua Tsur tidak dimasukkan, karena banyak ulama menilai riwayatnya lemah.',
 'Kisah kain Hajar Aswad dan Umar memikul gandum terkenal dalam buku sejarah, tetapi kekuatan riwayatnya dibahas para ulama. Karena itu ditulis dengan kata “diceritakan”.',
 'Tanggal pasti beberapa peristiwa, seperti kelahiran Nabi dan Isra Mikraj, berbeda menurut para ahli. Aplikasi menulis “sekitar”.',
 'Perang dan wafatnya para khalifah diceritakan singkat, tanpa rincian kekerasan.',
 'Perselisihan pada masa Ali r.a. ditulis netral, tanpa menyalahkan pihak mana pun.',
 'Penerbangan Ibnu Firnas dan Fatimah Al-Fihri sebagai pendiri Al-Qarawiyyin berasal dari catatan yang jauh lebih muda. Aplikasi menyebutkan hal itu.',
 'Angka dengan nol berasal dari India dan kertas dari Tiongkok. Ilmuwan muslim mengembangkan dan menyebarkannya.',
 'Tidak ada gambar Nabi, sahabat, malaikat, atau tokoh lain.'
];
