// Isi pelajaran. Nama huruf dan tempat keluarnya mengikuti pembagian makhraj yang umum diajarkan
// (tenggorokan, lidah, bibir). Sumber tiap bagian ada di README.md.
const H=[ // huruf, nama, bunyi, area gambar mulut, cara mengucapkan, titik
['ا','Alif','a','pangkal','Dari pangkal tenggorokan, mulut terbuka.','tegak lurus, tanpa titik'],
['ب','Ba','ba','bibir','Kedua bibir dirapatkan, lalu dibuka.','satu titik di bawah'],
['ت','Ta','ta','ujung','Ujung lidah menempel di pangkal gigi seri atas.','dua titik di atas'],
['ث','Tsa','tsa','gigi','Ujung lidah menyentuh ujung gigi seri atas. Ada angin yang keluar.','tiga titik di atas'],
['ج','Jim','ja','tengahlidah','Tengah lidah menempel di langit-langit.','satu titik di perut'],
['ح','Ḥa','ḥa','tengah','Dari tengah tenggorokan, bersih seperti menghembuskan napas hangat ke kaca.','perut kosong, tanpa titik'],
['خ','Kha','kha','ujungteng','Dari ujung tenggorokan yang dekat mulut, terdengar serak.','satu titik di atas'],
['د','Dal','da','ujung','Ujung lidah menempel di pangkal gigi seri atas.','tanpa titik'],
['ذ','Dzal','dza','gigi','Ujung lidah menyentuh ujung gigi seri atas, suaranya bergetar.','satu titik di atas'],
['ر','Ra','ra','ujung','Ujung lidah mendekati gusi atas, bergetar ringan.','melengkung turun, tanpa titik'],
['ز','Zai','za','ujung','Ujung lidah dekat gigi seri, suaranya mendesis dan bergetar.','satu titik di atas'],
['س','Sin','sa','ujung','Ujung lidah dekat gigi seri, suaranya mendesis tipis.','tiga gigi, tanpa titik'],
['ش','Syin','sya','tengahlidah','Tengah lidah mendekati langit-langit, angin menyebar.','tiga gigi, tiga titik di atas'],
['ص','Shad','sha','ujung','Seperti Sin, tetapi pangkal lidah terangkat sehingga suaranya tebal.','seperti telur, tanpa titik'],
['ض','Dhad','dha','sisi','Sisi lidah menempel di gigi geraham atas. Suaranya tebal.','seperti Shad, satu titik di atas'],
['ط','Tha','tha','ujung','Seperti Ta, tetapi pangkal lidah terangkat sehingga suaranya tebal.','ada tiang, tanpa titik'],
['ظ','Zha','zha','gigi','Seperti Dzal, tetapi pangkal lidah terangkat sehingga suaranya tebal.','ada tiang, satu titik'],
['ع',"'Ain","'a",'tengah','Dari tengah tenggorokan.','mulut terbuka, tanpa titik'],
['غ','Ghain','gha','ujungteng','Dari ujung tenggorokan yang dekat mulut.',"seperti 'Ain, satu titik di atas"],
['ف','Fa','fa','bibirgigi','Bibir bawah bagian dalam menyentuh ujung gigi seri atas.','satu titik di atas'],
['ق','Qaf','qa','pangkallidah','Pangkal lidah menempel di langit-langit belakang. Suaranya tebal.','dua titik di atas'],
['ك','Kaf','ka','pangkallidah','Pangkal lidah juga, sedikit lebih ke depan daripada Qaf. Suaranya tipis.','ada hamzah kecil di dalam'],
['ل','Lam','la','ujung','Tepi ujung lidah menempel di gusi gigi atas.','seperti kail, tanpa titik'],
['م','Mim','ma','bibir','Kedua bibir dirapatkan, ada dengung dari hidung.','kepala bulat, tanpa titik'],
['ن','Nun','na','ujung','Ujung lidah menempel di gusi atas, ada dengung dari hidung.','satu titik di atas mangkuk'],
['ه','Ha','ha','pangkal','Dari pangkal tenggorokan, ringan seperti menghela napas.','seperti lingkaran, tanpa titik'],
['و','Wau','wa','bibir','Kedua bibir dibulatkan, tidak sampai rapat.','kepala bulat dan ekor, tanpa titik'],
['ي','Ya','ya','tengahlidah','Tengah lidah mendekati langit-langit.','dua titik di bawah']];
const HAR=['\u064e','\u0650','\u064f'],NHAR=['fathah','kasrah','dhammah'],VOK=['a','i','u'];
const bunyi3=(i,v)=>H[i][2].slice(0,-1)+VOK[v];
const arab=(i,v)=>v==null?H[i][0]:H[i][0]+HAR[v];
const PUTUS=[0,7,8,9,10,26]; // tidak menyambung ke huruf sesudahnya
const MIRIP={0:[17,25],1:[2,24,27],2:[15,7,3],3:[11,8,2],4:[5,6,10],5:[25,6,4],6:[5,4,18],7:[8,2,14],8:[10,16,7],9:[10,18,7],10:[8,9,16],11:[12,3,13],12:[11,13,3],13:[14,11,12],14:[13,7,16],15:[2,16,13],16:[8,15,10],17:[0,18,5],18:[17,6,9],19:[20,1,18],20:[21,19,18],21:[20,22,6],22:[21,0,24],23:[24,26,1],24:[23,1,22],25:[5,0,6],26:[19,23,9],27:[1,2,24]};

const TAHAP=[
{id:'huruf',nama:'Kenal Huruf',ket:'28 huruf hijaiah',cocok:'Belum hafal huruf hijaiah'},
{id:'sambung',nama:'Huruf Sambung',ket:'Huruf bergandengan jadi kata',cocok:'Hafal huruf, belum lancar kalau disambung'},
{id:'harakat',nama:'Harakat',ket:'Bunyi a, i, u',cocok:'Bisa huruf sambung, masih bingung a, i, u'},
{id:'tanda',nama:'Panjang, Mati, Ganda',ket:'Mad, tanwin, sukun, tasydid',cocok:'Lancar a, i, u, belum bisa bacaan panjang dan tasydid'},
{id:'tajwid',nama:'Tajwid Dasar',ket:'Dengung, jelas, samar, pantul',cocok:'Sudah bisa membaca, ingin belajar tajwid'}];
const PEL=[
{id:'h1',t:0,j:'huruf',nama:'Alif sampai Tsa',h:[0,1,2,3]},{id:'h2',t:0,j:'huruf',nama:'Jim, Ḥa, Kha',h:[4,5,6]},{id:'h3',t:0,j:'huruf',nama:'Dal sampai Zai',h:[7,8,9,10]},{id:'h4',t:0,j:'huruf',nama:'Sin sampai Dhad',h:[11,12,13,14]},{id:'h5',t:0,j:'huruf',nama:'Tha sampai Ghain',h:[15,16,17,18]},{id:'h6',t:0,j:'huruf',nama:'Fa sampai Lam',h:[19,20,21,22]},{id:'h7',t:0,j:'huruf',nama:'Mim sampai Ya',h:[23,24,25,26,27]},
{id:'s1',t:1,j:'sambung',nama:'Sambung: Ba sampai Kha',h:[1,2,3,4,5,6],k:'sambung1'},{id:'s2',t:1,j:'sambung',nama:'Sambung: Alif, Dal sampai Dhad',h:[0,7,8,9,10,11,12,13,14],k:'sambung2'},{id:'s3',t:1,j:'sambung',nama:'Sambung: Tha sampai Lam',h:[15,16,17,18,19,20,21,22],k:'sambung3'},{id:'s4',t:1,j:'sambung',nama:'Sambung: Mim sampai Ya',h:[23,24,25,26,27],k:'sambung4'},
{id:'v1',t:2,j:'harakat',nama:'A I U: Alif sampai Kha',h:[0,1,2,3,4,5,6],k:'harakat1'},{id:'v2',t:2,j:'harakat',nama:'A I U: Dal sampai Dhad',h:[7,8,9,10,11,12,13,14],k:'harakat2'},{id:'v3',t:2,j:'harakat',nama:'A I U: Tha sampai Lam',h:[15,16,17,18,19,20,21,22],k:'harakat3'},{id:'v4',t:2,j:'harakat',nama:'A I U: Mim sampai Ya',h:[23,24,25,26,27],k:'harakat4'},
{id:'p1',t:3,j:'kata',nama:'Panjang aa',k:'mad_a',ciri:'dibaca panjang',cek:/\u064e\u0627/,isi:'Fathah yang diikuti <b>alif</b> dibaca panjang, 2 ketukan. Namanya <b>mad thabi\'i</b>.',tunjuk:'\u0628\u064e\u0627'},
{id:'p2',t:3,j:'kata',nama:'Panjang ii',k:'mad_i',ciri:'dibaca panjang',cek:/\u0650\u064a\u0652/,isi:'Kasrah yang diikuti <b>ya mati</b> dibaca panjang, 2 ketukan. Ini juga mad thabi\'i.',tunjuk:'\u0628\u0650\u064a\u0652'},
{id:'p3',t:3,j:'kata',nama:'Panjang uu',k:'mad_u',ciri:'dibaca panjang',cek:/\u064f\u0648\u0652/,isi:'Dhammah yang diikuti <b>wau mati</b> dibaca panjang, 2 ketukan. Ini juga mad thabi\'i.',tunjuk:'\u0628\u064f\u0648\u0652'},
{id:'p4',t:3,j:'kata',nama:'Harakat berdiri',k:'berdiri',ciri:'punya harakat berdiri',cek:/[\u0670\u0656\u0657]/,isi:'Di mushaf Indonesia ada fathah berdiri, kasrah berdiri, dan dhammah terbalik. Bacaannya panjang, 2 ketukan, walaupun tidak ada alif, ya, atau wau.',tunjuk:'\u0647\u0670 \u0647\u0656 \u0647\u0657'},
{id:'p5',t:3,j:'kata',nama:'Tanwin',k:'tanwin',ciri:'bertanwin',cek:/[\u064b\u064c\u064d]/,isi:'Harakat yang ditulis dobel namanya <b>tanwin</b>. Bunyinya ditambah <b>n</b> di akhir: an, in, un.',tunjuk:'\u0628\u064b\u0627 \u0628\u064d \u0628\u064c'},
{id:'p6',t:3,j:'kata',nama:'Sukun, huruf mati',k:'sukun',ciri:'punya huruf mati',cek:/\u0652/,isi:'Tanda <b>sukun</b> membuat huruf mati. Hurufnya dibaca tanpa a, i, u, menempel pada huruf sebelumnya.',tunjuk:'\u0628\u0652'},
{id:'p7',t:3,j:'kata',nama:'Tasydid, huruf ganda',k:'tasydid',ciri:'bertasydid',cek:/\u0651/,isi:'Tanda <b>tasydid</b> artinya hurufnya dobel. Tahan sebentar di huruf itu, lalu lanjutkan.',tunjuk:'\u0628\u0651\u064e'},
{id:'t1',t:4,j:'tajwid',nama:'Alif lam qamariyah',k:'qamariyah',hk:['qamariyah']},{id:'t2',t:4,j:'tajwid',nama:'Alif lam syamsiyah',k:'syamsiyah',hk:['syamsiyah']},
{id:'t3',t:4,j:'tajwid',nama:'Qalqalah',k:'qalqalah',hk:['qalqalah']},{id:'t4',t:4,j:'tajwid',nama:'Ghunnah',k:'ghunnah',hk:['ghunnah']},
{id:'t5',t:4,j:'tajwid',nama:'Izhar',k:'izhar',hk:['izhar']},{id:'t6',t:4,j:'tajwid',nama:'Idgham bighunnah',hk:['bighunnah']},{id:'t7',t:4,j:'tajwid',nama:'Idgham bilaghunnah',hk:['bilaghunnah']},
{id:'t8',t:4,j:'tajwid',nama:'Iqlab',k:'iqlab',hk:['iqlab']},{id:'t9',t:4,j:'tajwid',nama:'Ikhfa',k:'ikhfa',hk:['ikhfa']},
{id:'t10',t:4,j:'tajwid',nama:'Hukum mim mati',hk:['ikhfa_syafawi','mimi','izhar_syafawi'],c:'mim'},
{id:'t11',t:4,j:'waqaf',nama:'Tanda waqaf',hk:[]}];
const pel=id=>PEL.find(p=>p.id===id);

const HK={
qamariyah:{n:'Alif lam qamariyah',huruf:'ا ب غ ح ج ك و خ ف ع ق ي م ه',saat:'Alif lam bertemu salah satu huruf ini',cara:'Lam dibaca jelas: al.',tip:'Cirinya: ada tanda sukun di atas lam.'},
syamsiyah:{n:'Alif lam syamsiyah',huruf:'ت ث د ذ ر ز س ش ص ض ط ظ ل ن',saat:'Alif lam bertemu salah satu huruf ini',cara:'Lam tidak dibaca. Langsung masuk ke huruf berikutnya yang bertasydid.',tip:'Cirinya: ada tanda tasydid pada huruf sesudah lam.'},
qalqalah:{n:'Qalqalah',huruf:'ب ج د ط ق',saat:'Huruf ini mati, atau dibaca mati karena berhenti',cara:'Bunyinya dipantulkan.',tip:'Di tengah bacaan pantulannya ringan. Saat berhenti di ujung ayat pantulannya lebih kuat.'},
ghunnah:{n:'Ghunnah',huruf:'م ن',saat:'Mim atau nun bertasydid',cara:'Didengungkan lewat hidung, 2 ketukan.',tip:'Coba pegang hidungmu, terasa bergetar.'},
izhar:{n:'Izhar',huruf:'ء ه ع ح غ خ',saat:'Nun mati atau tanwin bertemu salah satu huruf ini',cara:'N dibaca jelas, tanpa dengung.',tip:'Semua huruf ini keluar dari tenggorokan.'},
bighunnah:{n:'Idgham bighunnah',huruf:'ي ن م و',saat:'Nun mati atau tanwin bertemu salah satu huruf ini di kata berikutnya',cara:'N melebur ke huruf berikutnya, dengan dengung.',tip:'Kalau bertemu di dalam satu kata, N tetap dibaca jelas.'},
bilaghunnah:{n:'Idgham bilaghunnah',huruf:'ل ر',saat:'Nun mati atau tanwin bertemu salah satu huruf ini',cara:'N melebur ke huruf berikutnya, tanpa dengung.',tip:'Hanya dua huruf: lam dan ra.'},
iqlab:{n:'Iqlab',huruf:'ب',saat:'Nun mati atau tanwin bertemu huruf ini',cara:'N berubah menjadi M, dengan dengung.',tip:'Di mushaf ada mim kecil sebagai penanda.'},
ikhfa:{n:'Ikhfa',huruf:'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك',saat:'Nun mati atau tanwin bertemu salah satu huruf ini',cara:'N dibaca samar, dengan dengung.',tip:'Lidah jangan menempel penuh seperti membaca N biasa.'},
ikhfa_syafawi:{n:'Ikhfa syafawi',huruf:'ب',saat:'Mim mati bertemu huruf ini',cara:'M dibaca samar di bibir, dengan dengung.',tip:''},
mimi:{n:'Idgham mimi',huruf:'م',saat:'Mim mati bertemu mim',cara:'Kedua M dilebur, dengan dengung.',tip:'Nama lainnya idgham mitslain.'},
izhar_syafawi:{n:'Izhar syafawi',huruf:'',saat:'Mim mati bertemu huruf selain mim dan ba',cara:'M dibaca jelas, tanpa dengung.',tip:''}};
const WAQAF=[['\u06d8','Mim','Berhenti di sini.'],['\u06d9','Lam alif','Jangan berhenti di sini, teruskan. Kecuali tepat di ujung ayat, boleh berhenti.'],['\u06da','Jim','Boleh berhenti, boleh terus.'],['\u06d6','Shalla','Boleh berhenti, tetapi lebih baik terus.'],['\u06d7','Qalla','Boleh terus, tetapi lebih baik berhenti.'],['\u06db','Titik tiga berpasangan','Berhenti di salah satunya saja.']];
const NAMASURAT={1:'Al-Fatihah',2:'Al-Baqarah',4:"An-Nisa'",11:'Hud',22:'Al-Hajj',23:"Al-Mu'minun",28:'Al-Qasas',33:'Al-Ahzab',42:'Asy-Syura',43:'Az-Zukhruf',45:'Al-Jasiyah',46:'Al-Ahqaf',47:'Muhammad',48:'Al-Fath',54:'Al-Qamar',57:'Al-Hadid',58:'Al-Mujadalah',59:'Al-Hasyr',61:'As-Saff',62:"Al-Jumu'ah",66:'At-Tahrim',69:'Al-Haqqah',70:"Al-Ma'arij",71:'Nuh',72:'Al-Jinn',73:'Al-Muzzammil',74:'Al-Muddassir',75:'Al-Qiyamah',76:'Al-Insan',77:'Al-Mursalat',78:"An-Naba'",82:'Al-Infitar',85:'Al-Buruj',87:"Al-A'la",98:'Al-Bayyinah',110:'An-Nasr',79:"An-Nazi'at",80:"'Abasa",81:'At-Takwir',83:'Al-Mutaffifin',84:'Al-Insyiqaq',86:'At-Tariq',88:'Al-Gasyiyah',90:'Al-Balad',91:'Asy-Syams',92:'Al-Lail',94:'Asy-Syarh',95:'At-Tin',96:"Al-'Alaq",97:'Al-Qadr',99:'Az-Zalzalah',100:"Al-'Adiyat",101:"Al-Qari'ah",102:'At-Takasur',103:"Al-'Asr",104:'Al-Humazah',105:'Al-Fil',106:'Quraisy',107:"Al-Ma'un",108:'Al-Kausar',109:'Al-Kafirun',111:'Al-Lahab',112:'Al-Ikhlas',113:'Al-Falaq',114:'An-Nas'};
const sumber=k=>{const [s,a]=k.split(':');return 'QS '+(NAMASURAT[s]||s)+': '+a};
const MISI=[['pel','Selesaikan 1 pelajaran',1],['benar','Jawab benar 12 kali',12],['baca','Baca sendiri 8 kartu',8],['tulis','Tulis 3 huruf',3],['tangkap','Tangkap 10 layangan huruf',10],['cari','Temukan 4 bacaan di Cari Hukum',4],['dengar','Dengarkan 15 bacaan',15]];
