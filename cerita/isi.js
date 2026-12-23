// Isi cerita: masalah, kalimat bantuan, kata, stiker, misi, dan soal Bengkel Kalimat.
// {n} = nama tokoh, {m} = nama teman, {t} = tempat ("di hutan"). [a|b|c] = pilihan yang bisa diketuk anak.
const MASALAH={
 hilang:{ic:'🎒',n:'Barang kesayangan hilang',ex:'sedih',tanya:'Barang apa yang hilang? Bagaimana perasaan {n}?',judul:'Misteri Barang yang Hilang',
  m:'Tiba-tiba, {n} sadar bahwa [tas|topi|boneka|sepeda] kesayangannya hilang. {n} merasa [sedih|panik|bingung] karena barang itu [hadiah dari Nenek|sangat berharga|baru dibeli].',
  u:'{n} mencari ke [segala arah|tempat yang tersembunyi|balik pintu tua]. Lalu, ia [mengikuti jejak kaki|bertanya kepada orang di sekitar|mengingat-ingat dengan tenang].',
  a:'Akhirnya, barang itu ditemukan [di dalam kotak tua|di bawah tumpukan daun|di tangan seekor monyet lucu]. Sejak itu, {n} selalu [menyimpan barang dengan rapi|menjaga barangnya|berterima kasih kepada penolongnya].'},
 sesat:{ic:'🧭',n:'Tersesat',ex:'takut',tanya:'Mengapa {n} bisa tersesat? Apa yang ia lihat di sekitarnya?',judul:'Mencari Jalan Pulang',
  m:'Karena terlalu asyik [mengejar kupu-kupu|melihat-lihat|bernyanyi], {n} tidak sadar sudah berjalan sangat jauh. Semua jalan terlihat [sama|gelap|asing] dan {n} mulai [takut|cemas|bingung].',
  u:'{n} menarik napas agar tenang. Kemudian, ia [membaca peta|mencari petunjuk|bertanya kepada petugas] dan berjalan [pelan-pelan|dengan hati-hati|sambil memberi tanda].',
  a:'Akhirnya, {n} melihat [cahaya rumahnya|jalan yang ia kenal|keluarganya melambaikan tangan]. {n} berjanji untuk [selalu meminta izin|tidak berjalan terlalu jauh|membawa peta].'},
 telur:{ic:'🥚',n:'Menemukan telur misterius',ex:'kaget',tanya:'Seperti apa telur itu? Suara apa yang terdengar dari dalamnya?',judul:'Rahasia Telur Ajaib',
  m:'Di dekat kakinya, {n} menemukan sebuah telur yang [besar sekali|berkilau|berwarna pelangi]. Telur itu [bergerak-gerak|terasa hangat|berbunyi krak, krak]! {n} sangat [kaget|penasaran|heran].',
  u:'{n} [menyelimuti telur itu|menjaga telur itu semalaman|bernyanyi untuk telur itu]. Ia juga mencari [induknya|sarang yang aman|bantuan kakek yang bijak].',
  a:'Krak! Dari dalam telur keluar [bayi naga|anak burung raksasa|penyu kecil bersayap]. Makhluk itu [memeluk {n}|tersenyum lebar|menari-nari] dan mereka menjadi [sahabat|teman bermain|satu tim penjelajah].'},
 peta:{ic:'🗺️',n:'Menemukan peta harta karun',ex:'semangat',tanya:'Dari mana peta itu berasal? Ke mana peta itu menunjuk?',judul:'Petualangan Mencari Harta Karun',
  m:'Saat sedang duduk, {n} menemukan peta [tua|kusut|rahasia] di dalam [botol|buku|kotak kayu]. Ada tanda silang merah di atas gambar [pohon besar|batu tinggi|jembatan].',
  u:'{n} mengikuti peta itu selangkah demi selangkah. Ia harus [melompati lubang|memecahkan teka-teki|melewati jalan sempit] dengan [berani|teliti|sabar].',
  a:'Di tempat tanda silang, {n} menemukan peti berisi [buku cerita|koin emas|benih bunga ajaib]. {n} [membagikannya kepada teman-teman|menyimpannya dengan baik|memakainya untuk menolong orang].'},
 badai:{ic:'⛈️',n:'Badai besar datang',ex:'takut',su:'hujan',tanya:'Apa yang {n} dengar dan lihat ketika badai datang?',judul:'Hari Ketika Badai Datang',
  m:'Tiba-tiba, langit menjadi [gelap|kelabu|menakutkan]. Angin bertiup [kencang|dingin|sangat kuat] dan terdengar bunyi [duar|wus|gluduk]! {n} harus segera berlindung.',
  u:'{n} berlari mencari [tempat yang aman|atap yang kuat|teman-temannya]. Di sana, ia [menyalakan senter|membantu yang ketakutan|bernyanyi agar semua tenang].',
  a:'Setelah badai reda, muncul [pelangi yang indah|matahari yang hangat|kupu-kupu berwarna-warni]. Semua orang [berterima kasih kepada {n}|membersihkan tempat itu bersama|bersorak gembira].'},
 teman:{ic:'💔',n:'Bertengkar dengan sahabat',ex:'marah',tanya:'Apa yang membuat mereka bertengkar? Apa yang {n} rasakan?',judul:'Sahabat Selamanya',
  m:'Hari itu, {n} bertengkar dengan sahabatnya karena [berebut mainan|salah paham|tidak mau bergantian]. {n} merasa [kesal|marah|kecewa], lalu mereka [saling diam|pergi sendiri-sendiri|tidak mau bermain].',
  u:'Setelah berpikir, {n} sadar bahwa [ia juga bersalah|bermain sendiri itu sepi|sahabatnya sangat baik]. Ia [menulis surat maaf|membawa kue|mendatangi sahabatnya] dengan hati [tulus|berdebar|lembut].',
  a:'"Maafkan aku, ya," kata {n}. Sahabatnya [tersenyum|memeluknya|mengangguk senang] dan mereka kembali [bermain bersama|tertawa|berbagi mainan]. Ternyata, [meminta maaf|mendengarkan teman|berbagi] membuat hati terasa ringan.'},
 lapar:{ic:'👾',n:'Monster kecil yang lapar',ex:'kaget',tanya:'Seperti apa monster itu? Apa yang ia makan?',judul:'Monster Kecil yang Lapar',
  m:'Nyam, nyam! Semua [roti|buah|kue] tiba-tiba habis. Ternyata, ada monster kecil berbulu [ungu|hijau|belang-belang] yang sedang [lapar|menangis|bersembunyi].',
  u:'{n} tidak lari. Ia [menyapa monster itu|bertanya dengan ramah|memberinya minum], lalu mengajaknya [memasak sup|membuat nasi goreng|menanam sayur] bersama.',
  a:'Monster itu [kenyang|senang|tertawa geli] dan meminta maaf. Sekarang, ia [membuka warung makan|membantu {n} memasak|selalu meminta izin] dan semua orang [menyukainya|tidak takut lagi|makan bersama].'},
 mesin:{ic:'⚙️',n:'Mesin ajaib rusak',ex:'kaget',tanya:'Mesin apa yang rusak? Apa akibatnya?',judul:'Mesin Ajaib yang Rusak',
  m:'Bip, bip, duk! Mesin [pembuat es krim|penerbang|waktu] milik {n} tiba-tiba [berasap|mati|berputar terbalik]. Akibatnya, semua benda menjadi [mengecil|melayang|berwarna biru]!',
  u:'{n} memeriksa mesin itu dengan [teliti|cepat|kaca pembesar]. Ia mengganti [baut|roda gigi|kabel] yang rusak dan mencoba [sekali lagi|sampai tiga kali|cara yang baru].',
  a:'Ting! Mesin itu menyala lagi dan semuanya kembali [normal|seperti semula|seru]. {n} belajar bahwa [mencoba lagi itu penting|kesalahan bisa diperbaiki|kerja keras ada hasilnya].'},
 lomba:{ic:'🏆',n:'Lomba yang sulit',ex:'takut',tanya:'Lomba apa yang diikuti {n}? Mengapa terasa sulit?',judul:'Lomba Paling Seru',
  m:'Hari ini ada lomba [lari|menyanyi|membuat layang-layang]. {n} ingin ikut, tetapi ia merasa [gugup|tidak yakin|malu] karena lawannya sangat [hebat|cepat|terkenal].',
  u:'{n} berlatih [setiap pagi|dengan tekun|bersama teman]. Ketika lomba dimulai, ia [menarik napas dalam-dalam|terus berusaha|menolong peserta yang jatuh].',
  a:'{n} [menjadi juara|mendapat tepuk tangan meriah|tidak menang, tetapi tetap bangga]. Bagi {n}, yang terpenting adalah [berani mencoba|berusaha dengan jujur|bergembira bersama].'},
 tidur:{ic:'🌙',n:'Tidak bisa tidur',ex:'sedih',su:'malam',tanya:'Apa yang membuat {n} tidak bisa tidur?',judul:'Malam Tanpa Mengantuk',
  m:'Malam sudah larut, tetapi {n} tidak bisa tidur. Ada suara [tik, tik|uhu, uhu|kresek, kresek] dari [balik jendela|bawah tempat tidur|atas atap]. {n} menjadi [penasaran|takut|gelisah].',
  u:'{n} mengambil [senter|selimut|sapu kecil], lalu berjalan [pelan-pelan|berjinjit|tanpa suara]. Ternyata, suara itu berasal dari [anak kucing|bintang jatuh|burung hantu yang kesepian].',
  a:'{n} [menemaninya|memberinya selimut|mendongeng untuknya] sampai mereka berdua [mengantuk|tertidur pulas|menguap lebar]. Malam itu menjadi malam yang [hangat|tenang|tak terlupakan].'},
 pintu:{ic:'🚪',n:'Pintu rahasia terbuka',ex:'kaget',tanya:'Bagaimana {n} menemukan pintu itu? Apa yang ada di baliknya?',judul:'Di Balik Pintu Rahasia',
  m:'{n} menyentuh sebuah batu, lalu kriet! Sebuah pintu rahasia terbuka. Di baliknya ada [negeri permen|kota mini|taman yang bercahaya], tetapi penghuninya terlihat [sedih|lesu|kebingungan].',
  u:'Mereka bercerita bahwa [lampu negeri itu padam|raja mereka sakit|lagu ajaib mereka hilang]. {n} membantu dengan [menyusun rencana|mencari obat|bernyanyi keras-keras].',
  a:'Negeri itu kembali [terang|ceria|penuh warna]! {n} mendapat hadiah [kunci emas|bintang kecil|topi ajaib] dan boleh [datang kapan saja|membawa teman|menjadi pahlawan mereka].'},
 sampah:{ic:'🗑️',n:'Tempat ini penuh sampah',ex:'marah',tanya:'Dari mana sampah itu? Siapa yang terganggu?',judul:'Pahlawan Kebersihan',
  m:'{n} terkejut melihat sampah [plastik|botol|kertas] berserakan. Baunya [tidak enak|menyengat|busuk] dan hewan-hewan menjadi [sakit|sedih|sulit bergerak].',
  u:'{n} mengajak semua orang untuk [memungut sampah|membuat tempat sampah|memilah sampah]. Botol bekas mereka ubah menjadi [pot bunga|mainan|celengan].',
  a:'Sekarang tempat itu [bersih|indah|harum] lagi. Hewan-hewan [bermain dengan gembira|kembali pulang|bernyanyi riang], dan semua orang berjanji [membuang sampah pada tempatnya|menjaga alam|memakai tas kain].'}
};
const AWAL='Pada suatu [pagi|sore|hari libur] yang [cerah|sejuk|tenang], {n} sedang [berjalan-jalan|bermain|mencari ide seru] {t}. {n} terkenal [berani|baik hati|lucu|pintar].';
const AWALT=' Ia ditemani {m}, sahabatnya yang [setia|periang|suka bercanda].';
const SERU='Tiba-tiba, terdengar suara [gedebuk|cit, cit|tawa kecil] dari balik [semak|pintu|tumpukan kotak]. {n} [mengintip|mendekat|melompat mundur]. Ternyata, itu adalah [tupai yang tersangkut|teman baru|robot kecil yang tersesat]!';
const BAGIAN={
 awal:{ic:'🌱',n:'Awal cerita',ex:'senang',tanya:'Siapa tokohmu? Di mana ia berada? Apa yang sedang ia lakukan?',mulai:['Pada suatu hari, ','Di sebuah tempat yang indah, ','Pagi itu, {n} ','{n} adalah ']},
 masalah:{ic:'⚡',n:'Masalah muncul',mulai:['Tiba-tiba, ','Ketika sedang asyik, ','Aduh! ','{n} merasa ']},
 seru:{ic:'🎢',n:'Kejadian seru',ex:'kaget',tanya:'Kejadian apa yang membuat ceritamu makin seru?',mulai:['Belum selesai, ','Dari kejauhan, ','Ternyata, ','"Lihat itu!" kata {n}. ']},
 usaha:{ic:'💡',n:'Usaha tokoh',ex:'semangat',tanya:'Apa yang dilakukan {n} untuk menyelesaikan masalah? Siapa yang membantu?',mulai:['{n} mendapat ide. ','Mula-mula, ','Kemudian, ','Dengan berani, ']},
 akhir:{ic:'🎉',n:'Akhir cerita',ex:'senang',tanya:'Bagaimana masalahnya selesai? Apa yang dipelajari {n}?',mulai:['Akhirnya, ','Sejak saat itu, ','Semua orang ','{n} belajar bahwa ']}
};
const KATA={
 'Sifat':'besar|kecil|tinggi|gelap|terang|indah|aneh|cepat|lembut|berani|ramah|lucu|harum|berkilau|sunyi|ramai',
 'Perasaan':'senang|sedih|takut|kaget|marah|malu|bangga|lega|penasaran|gembira|cemas|terharu',
 'Penghubung':'dan|lalu|kemudian|karena|tetapi|sehingga|ketika|setelah|sebelum|supaya|akhirnya|meskipun',
 'Kerja':'berlari|melompat|berbisik|tertawa|menolong|mencari|bersembunyi|berteriak|terbang|memanjat|tersenyum|memeluk',
 'Bunyi':'Byur!|Krak!|Wus!|Duar!|Kriet!|Ting!|Gedebuk!|Hap!|Tok, tok!|Cit, cit!'
};
for(const k in KATA)KATA[k]=KATA[k].split('|');
const SIFAT=new Set([...KATA.Sifat,...KATA.Perasaan,...'baik|pintar|cantik|tua|muda|jauh|dekat|panjang|pendek|berat|ringan|panas|dingin|hangat|bersih|kotor|baru|lama|manis|pahit|tajam|cerah|sejuk|tenang|sabar|jujur|rajin|kuat|lemah|merah|biru|hijau|kuning|putih|hitam|ungu|wangi|lebat|luas|sempit|licin|kencang|lapar|haus|lelah|hebat|ajaib|rahasia|misterius|cantik|imut|nakal'.split('|')]);
const SAMBUNG=new Set([...KATA.Penghubung,'atau','agar','jika','kalau','saat','sambil','sedangkan','namun','walaupun','sejak','hingga','sampai']);

// ---------- pemeriksa tulisan ----------
const TEMPATDI='rumah|sekolah|hutan|pantai|pasar|desa|kota|laut|langit|gua|kastil|sana|sini|situ|mana|dalam|luar|atas|bawah|depan|belakang|samping|sebelah|tengah|antara|kamar|taman|jalan|sungai|gunung|kebun|kelas|dapur|halaman|lapangan|jakarta|pohon|meja|kursi|lantai|tanah|bulan|awan|perpustakaan|kantin|warung|toko|masjid|sawah|kolam|pinggir|tepi|dekat|tempat'.split('|');
const SINGKAT={yg:'yang',dgn:'dengan',krn:'karena',karna:'karena',utk:'untuk',tdk:'tidak',gak:'tidak',ga:'tidak',blm:'belum',sdh:'sudah',udh:'sudah',klo:'kalau',kalo:'kalau',jd:'jadi',dr:'dari',pd:'pada',jg:'juga',bgt:'sekali',tp:'tetapi',tapi:'tetapi',trs:'terus',sm:'sama',org:'orang',sy:'saya',spt:'seperti',tmn:'teman'};
const GEO='indonesia|jakarta|jawa|sumatra|bali|papua|kalimantan|sulawesi|monas|bandung|senin|selasa|rabu|kamis|jumat|sabtu|januari|februari|april|mei|juni|juli|agustus|september|oktober|november|desember'.split('|');
const kap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ATURAN=[
 {id:'ulang',n:'Kata ulang',tip:'Kata ulang ditulis lengkap dengan tanda hubung.',cari:t=>coba(/\b([A-Za-z]{3,})2(?![0-9A-Za-z])/g,t,m=>m[1]+'-'+m[1].toLowerCase())},
 {id:'singkat',n:'Kata singkatan',tip:'Dalam buku cerita, tulis katanya dengan lengkap dan baku.',cari:t=>coba(new RegExp('\\b('+Object.keys(SINGKAT).join('|')+')\\b','gi'),t,m=>/^[A-Z]/.test(m[0])?kap(SINGKAT[m[0].toLowerCase()]):SINGKAT[m[0].toLowerCase()])},
 {id:'dike',n:'Kata depan di dan ke',tip:'Kata "di" dan "ke" yang menunjukkan tempat ditulis terpisah.',cari:t=>coba(new RegExp('\\b(di|ke)('+TEMPATDI.join('|')+')(nya)?\\b','gi'),t,m=>/^keluar(nya)?$/i.test(m[0])?null:m[1]+' '+(m[2].toLowerCase()==='jakarta'?'Jakarta':m[2])+(m[3]||''))},
 {id:'spasi1',n:'Spasi',tip:'Tanda baca menempel pada kata di depannya.',cari:t=>coba(/ +([,.!?])(?!\.)/g,t,m=>m[1])},
 {id:'spasi2',n:'Spasi',tip:'Beri satu spasi setelah tanda baca.',cari:t=>coba(/([,!?.])([A-Za-z])/g,t,m=>m[1]+' '+m[2])},
 {id:'nama',n:'Huruf kapital nama',tip:'Nama orang, tempat, hari, dan bulan diawali huruf kapital.',cari:(t,nm)=>{for(const n of nm){const r=coba(new RegExp('(^|[^A-Za-z])('+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z])','gi'),t,m=>m[2]===n?null:m[1]+n,1);if(r)return r}return coba(new RegExp('\\b('+GEO.join('|')+')\\b','g'),t,m=>kap(m[0]))}},
 {id:'kapital',n:'Huruf kapital awal kalimat',tip:'Kalimat baru selalu diawali huruf kapital.',cari:t=>coba(/(^\s*|[.!?]\s+|\n\s*)(["“]?)([a-z][A-Za-z-]*)/g,t,m=>{if(/^\./.test(m[1])&&t[m.index-1]==='.')return null;return m[1]+m[2]+kap(m[3])},1)},
 {id:'akhir',n:'Tanda baca akhir',tip:'Akhir kalimat memerlukan tanda titik, tanda seru, atau tanda tanya.',cari:t=>{const m=/(\S+)\s*$/.exec(t);if(!m||/[.!?…]["”)]?$/.test(m[1]))return null;const b=m[1].replace(/,$/,'');return {i:m.index,l:t.length-m.index,dari:m[1],jadi:b+'.'}}}
];
function coba(re,t,f,grup){let m;re.lastIndex=0;while((m=re.exec(t))){const j=f(m);if(j!=null&&j!==m[0]&&!coba.abai.has(m[0].trim().toLowerCase()+m.index)){let d=m[0],i=m.index,k=j;if(grup&&m[1]){const p=m[1].length;d=d.slice(p);k=k.slice(p);i+=p}return {i,l:d.length,dari:d,jadi:k,kunci:m[0].trim().toLowerCase()+m.index}}if(m.index===re.lastIndex)re.lastIndex++}return null}
coba.abai=new Set();
function periksa(t,nama,abai=[]){coba.abai=new Set(abai);for(const r of ATURAN){const h=r.cari(t,nama);if(h&&!abai.includes(h.kunci||r.id))return {...h,r,kunci:h.kunci||r.id}}return null}
const kalimat=t=>(t.match(/[^.!?\n]+(?:[.!?]+["”]?|$)|\S+/g)||[]).map(x=>x.trim()).filter(Boolean);
const kataDi=t=>(t.toLowerCase().match(/[a-z]+(?:-[a-z]+)*/g)||[]);

// ---------- stiker ----------
const pecah=s=>s.split('|').map(x=>{const k=x.indexOf(' ');return {e:x.slice(0,k),n:x.slice(k+1)}});
const AWALSTIK=pecah('🌳 Pohon|🌸 Bunga|☀️ Matahari|⭐ Bintang|🏠 Rumah|⚽ Bola|🐦 Burung|🦋 Kupu-kupu|🐟 Ikan|🎈 Balon|🎒 Tas|📦 Kotak|🔦 Senter|🍎 Apel|❤️ Hati|💬 Balon kata');
const SETS=[
 ['Binatang seru','🐒 Monyet|🐅 Harimau|🐊 Buaya|🦜 Nuri|🐍 Ular|🐸 Katak|🦆 Bebek|🐐 Kambing'],
 ['Ayo berkendara','🚲 Sepeda|🛵 Skuter|🚂 Kereta api|🚁 Helikopter|⛵ Perahu layar|🚒 Mobil pemadam|🚜 Traktor|🎠 Komidi putar'],
 ['Benda ajaib','🧪 Ramuan|🗝️ Kunci kuno|💎 Permata|🏺 Guci tua|📜 Gulungan rahasia|🧲 Magnet|🔭 Teropong|⏰ Jam ajaib'],
 ['Alam dan cuaca','🌋 Gunung api|🌵 Kaktus|🍄 Jamur|🌻 Bunga matahari|🍁 Daun gugur|🌈 Pelangi|⛄ Boneka salju|🔥 Api unggun'],
 ['Pesta makanan','🍕 Piza|🍦 Es krim|🍗 Ayam goreng|🍌 Pisang|🍰 Kue|🍿 Berondong jagung|🍭 Permen|🥕 Wortel'],
 ['Tokoh tambahan','👻 Hantu lucu|🤡 Badut|👮 Polisi|👩‍🌾 Petani|🧙 Penyihir|👵 Nenek|👶 Bayi|🦖 Dinosaurus']
].map(([n,s])=>({n,it:pecah(s)}));
const STIK=SETS.flatMap((s,i)=>s.it.map((x,j)=>({...x,set:i,id:i*8+j})));

// ---------- misi harian ----------
const MISI=[
 {id:'halaman',ic:'📝',n:2,t:'Tulis 2 halaman cerita'},
 {id:'kata',ic:'✍️',n:25,t:'Tulis 25 kata dengan kalimatmu sendiri'},
 {id:'bengkel',ic:'🔧',n:1,t:'Selesaikan 1 putaran Bengkel Kalimat'},
 {id:'hias',ic:'🎨',n:3,t:'Tempel 3 stiker di gambar cerita'},
 {id:'sifat',ic:'🌈',n:3,t:'Pakai 3 kata sifat atau perasaan'},
 {id:'sambung',ic:'🔗',n:3,t:'Pakai 3 kata penghubung'},
 {id:'baca',ic:'📖',n:1,t:'Baca satu bukumu sampai tamat'}
];
const LENCANA=[
 ['📗','Buku pertama','Cetak 1 buku',s=>s.buku>=1],['📚','Penulis rajin','Cetak 5 buku',s=>s.buku>=5],['🏛️','Perpustakaan mini','Cetak 15 buku',s=>s.buku>=15],
 ['✒️','Seratus kata','Tulis 100 kata',s=>s.kata>=100],['🚀','Seribu kata','Tulis 1.000 kata',s=>s.kata>=1000],['🌍','Penjelajah','Pakai 6 tempat berbeda',s=>s.tempat>=6],
 ['🎭','Banyak tokoh','Pakai 6 tokoh berbeda',s=>s.tokoh>=6],['💬','Pandai berdialog','Tulis dialog dengan tanda petik',s=>s.dialog],['🔍','Mata jeli','Rapikan 20 kesalahan',s=>s.rapi>=20],
 ['🔧','Montir kalimat','Selesaikan 10 putaran Bengkel',s=>s.bengkel>=10],['🎢','Cerita panjang','Buat buku berisi 6 halaman',s=>s.panjang>=6],['🎯','Tekun','Selesaikan misi di 7 hari',s=>s.cap>=7]
];
const PANGKAT=[[0,'Calon Penulis'],[1,'Penulis Cilik'],[3,'Perakit Cerita'],[6,'Penulis Andal'],[10,'Master Cerita'],[20,'Legenda Pabrik Cerita']];

// ---------- Bengkel Kalimat ----------
const SUSUN='Ibu|memasak|sayur asem|di dapur.;Kucing itu|tidur|di atas|kursi.;Kami|bermain|layang-layang|di lapangan.;Ayah|membaca|koran|setiap pagi.;Adik|menangis|karena|jatuh.;Burung hantu|mencari|makan|pada malam hari.;Sari|menyiram|bunga|di halaman.;Paman|membeli|ikan segar|di pasar.;Nenek|menceritakan|dongeng|kepada kami.;Robot kecil|itu|bisa|menari.;Bimo|membuang|sampah|pada tempatnya.;Kelinci|melompat|melewati|pagar tinggi.;Pak Guru|menjelaskan|pelajaran|dengan sabar.;Kancil|menipu|buaya|di sungai.;Kakak|naik|bus|ke sekolah.;Para pelaut|melihat|pulau kecil|dari jauh.'.split(';').map(s=>s.split('|'));
const SMBG=['Adik tidak masuk sekolah ___ sakit.|karena|tetapi|atau|Kata "karena" menunjukkan sebab.','Rina ingin bermain, ___ hujan turun deras.|tetapi|atau|supaya|Kata "tetapi" menghubungkan dua hal yang berlawanan.','Kakak menyapu lantai ___ mengepelnya.|lalu|tetapi|karena|Kata "lalu" menunjukkan urutan kejadian.','Doni rajin berlatih ___ menjadi juara.|supaya|tetapi|atau|Kata "supaya" menunjukkan tujuan.','Kamu mau teh ___ susu?|atau|karena|sehingga|Kata "atau" dipakai untuk memilih.','Lampu padam ___ rumah menjadi gelap.|sehingga|tetapi|supaya|Kata "sehingga" menunjukkan akibat.','Ibu membeli wortel ___ kentang di pasar.|dan|karena|sehingga|Kata "dan" menambahkan sesuatu.','Naga itu besar, ___ hatinya sangat lembut.|tetapi|karena|supaya|Kata "tetapi" menghubungkan dua hal yang berlawanan.','Nisa membawa payung ___ langit mendung.|karena|atau|tetapi|Kata "karena" menunjukkan sebab.','Cuci tanganmu ___ makan!|sebelum|karena|atau|Kata "sebelum" menunjukkan waktu yang lebih awal.','Kami bersorak ___ tim kami menang.|ketika|atau|tetapi|Kata "ketika" menunjukkan waktu.','Jalan itu licin ___ Budi terpeleset.|sehingga|atau|supaya|Kata "sehingga" menunjukkan akibat.'];
const RAPI=['Kami pergi ke pantai.|Kami pergi kepantai.|kami pergi ke pantai.|Awal kalimat memakai huruf kapital, dan "ke" yang menunjukkan tempat ditulis terpisah.','Apakah kamu sudah makan?|Apakah kamu sudah makan.|apakah kamu sudah makan?|Kalimat tanya diakhiri tanda tanya.','Bimo tinggal di Jakarta.|Bimo tinggal di jakarta.|bimo tinggal di Jakarta.|Nama orang dan nama kota diawali huruf kapital.','Buku itu dibaca Sari.|Buku itu di baca Sari.|Buku itu dibaca sari.|Kata "dibaca" adalah kata kerja, jadi "di" ditulis serangkai.','Tolong, ada api!|Tolong, ada api?|tolong, ada api|Seruan diakhiri tanda seru.','Anak-anak bermain di taman.|Anak2 bermain di taman.|Anak-anak bermain ditaman.|Kata ulang ditulis lengkap, dan "di" untuk tempat ditulis terpisah.','Pada hari Senin, kami upacara.|Pada hari senin, kami upacara.|pada hari Senin, kami upacara.|Nama hari diawali huruf kapital.','Ibu membeli apel, jeruk, dan mangga.|Ibu membeli apel jeruk dan mangga.|Ibu membeli, apel jeruk dan mangga.|Tanda koma memisahkan benda yang disebutkan satu per satu.','Kucing itu tidur di bawah meja.|Kucing itu tidur dibawah meja.|kucing itu tidur di bawah meja|"Di bawah" menunjukkan tempat, jadi ditulis terpisah.','"Ayo, kita pulang!" kata Ibu.|Ayo, kita pulang! kata Ibu.|"ayo, kita pulang!" kata Ibu.|Ucapan tokoh diapit tanda petik dan diawali huruf kapital.','Aku suka membaca karena seru.|Aku suka membaca krn seru.|aku suka membaca karena seru.|Tulis kata dengan lengkap, tidak disingkat.','Siapa nama gurumu?|Siapa nama gurumu!|siapa nama gurumu.|Kalimat tanya diakhiri tanda tanya.'];
const ARTI=['Lawan kata "gelap" adalah ...|terang|hitam|malam|Kalau lampu menyala, ruangan menjadi terang.','Lawan kata "berani" adalah ...|penakut|kuat|marah|Orang yang tidak berani disebut penakut.','Arti yang sama dengan "gembira" adalah ...|senang|sedih|lelah|Gembira dan senang memiliki arti yang mirip.','Arti yang sama dengan "pintar" adalah ...|pandai|malas|lambat|Pintar dan pandai memiliki arti yang mirip.','Lawan kata "ramai" adalah ...|sepi|luas|besar|Tempat yang tidak ramai disebut sepi.','Arti yang sama dengan "indah" adalah ...|bagus|kotor|jauh|Indah berarti enak dipandang atau bagus.','Lawan kata "rajin" adalah ...|malas|pandai|sopan|Orang yang tidak rajin disebut malas.','Kata yang menggambarkan perasaan adalah ...|cemas|berlari|meja|Cemas adalah perasaan. Berlari adalah kegiatan.','Kata yang menunjukkan kegiatan adalah ...|memanjat|tinggi|pohon|Memanjat adalah sesuatu yang kita lakukan.','Arti yang sama dengan "takut" adalah ...|ngeri|bangga|lega|Ngeri berarti sangat takut.','Kata sifat yang cocok untuk "es" adalah ...|dingin|panas|berisik|Es terasa dingin saat disentuh.','Lawan kata "kasar" adalah ...|halus|keras|berat|Permukaan yang tidak kasar disebut halus.'];
const URUT=['Budi bangun pagi.|Ia mandi dan memakai seragam.|Ia berjalan ke sekolah.|Pelajaran pertama dimulai.','Ibu menanam biji cabai.|Tunas kecil mulai muncul.|Tanaman cabai berbunga.|Ibu memetik cabai merah.','Awan hitam menutupi langit.|Hujan turun sangat deras.|Hujan mulai reda.|Pelangi muncul di langit.','Nisa menemukan anak kucing yang basah.|Nisa mengeringkan bulunya.|Kucing itu diberi susu.|Kucing itu tidur dengan kenyang.','Kakak menyiapkan tepung dan telur.|Kakak mengaduk adonan.|Kakak memanggang adonan.|Kue matang dan siap dimakan.','Yosef melihat peta harta karun.|Ia mengikuti petunjuk peta.|Ia menggali tanah di tanda silang.|Ia membuka peti berisi koin.','Telur ayam dierami induknya.|Cangkang telur mulai retak.|Anak ayam keluar dari telur.|Anak ayam mencari makan bersama induknya.','Sari kehilangan pensilnya.|Ia mencari di dalam tas.|Bimo menemukan pensil itu di bawah meja.|Sari mengucapkan terima kasih.'].map(s=>s.split('|'));
