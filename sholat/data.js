// Semua bacaan. p = potongan: [arab, latin, arti]. q = ayat Al-Qur'an (tidak pernah dibacakan suara mesin).
// {s} diganti "sayyidina" bila setelan orang tua menyalakannya. smb = sumber teks.
const BACAAN={
 takbir:{n:'Takbir',ik:'🙌',k:'Dibaca saat memulai sholat dan setiap berpindah gerakan.',smb:'Lafal takbir sholat',
  p:[['اللَّهُ أَكْبَرُ','Allaahu akbar','Allah Mahabesar.']]},
 iftitah:{n:'Doa Iftitah',ik:'🌅',k:'Dibaca pelan setelah takbir pertama, hanya di rakaat pertama.',smb:'HR. Muslim (bagian awal); QS. Al-An’am 79, 162, 163. Lafal lengkap seperti yang umum diajarkan di Indonesia',
  p:[['اللَّهُ أَكْبَرُ كَبِيرًا','Allaahu akbaru kabiiraa','Allah Mahabesar dengan sebesar-besarnya.'],
  ['وَالْحَمْدُ لِلَّهِ كَثِيرًا','walhamdu lillaahi katsiiraa','Segala puji yang banyak bagi Allah.'],
  ['وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا','wa subhaanallaahi bukrataw wa ashiilaa','Mahasuci Allah pada waktu pagi dan petang.'],
  ['إِنِّي وَجَّهْتُ وَجْهِيَ','innii wajjahtu wajhiya','Sungguh, aku menghadapkan wajahku'],
  ['لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ','lilladzii fatharas samaawaati wal ardh','kepada Allah yang menciptakan langit dan bumi,'],
  ['حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ','haniifam muslimaw wa maa ana minal musyrikiin','dengan lurus dan berserah diri, dan aku bukan orang yang menyekutukan Allah.'],
  ['إِنَّ صَلَاتِي وَنُسُكِي','inna shalaatii wa nusukii','Sungguh, sholatku dan ibadahku,'],
  ['وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ','wa mahyaaya wa mamaatii lillaahi rabbil ‘aalamiin','hidupku dan matiku hanya untuk Allah, Tuhan seluruh alam.'],
  ['لَا شَرِيكَ لَهُ','laa syariika lah','Tidak ada sekutu bagi-Nya.'],
  ['وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ','wa bidzaalika umirtu wa ana minal muslimiin','Begitulah aku diperintah, dan aku termasuk orang muslim.']]},
 fatihah:{n:'Al-Fatihah',ik:'📖',q:1,k:'Wajib dibaca di setiap rakaat. Setelah selesai, ucapkan “aamiin”.',smb:'QS. Al-Fatihah 1–7, teks Tanzil.net',
  p:[['بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','Bismillaahir rahmaanir rahiim','Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.'],
  ['ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ','Alhamdu lillaahi rabbil ‘aalamiin','Segala puji bagi Allah, Tuhan seluruh alam.'],
  ['ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','Ar rahmaanir rahiim','Yang Maha Pengasih, Maha Penyayang.'],
  ['مَٰلِكِ يَوْمِ ٱلدِّينِ','Maaliki yaumid diin','Pemilik hari pembalasan.'],
  ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','Iyyaaka na‘budu wa iyyaaka nasta‘iin','Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami minta tolong.'],
  ['ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ','Ihdinash shiraathal mustaqiim','Tunjukilah kami jalan yang lurus,'],
  ['صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ','Shiraathal ladziina an‘amta ‘alaihim, ghairil maghdhuubi ‘alaihim wa ladh dhaalliin','yaitu jalan orang yang Engkau beri nikmat, bukan jalan mereka yang dimurkai dan bukan jalan mereka yang sesat.']]},
 kautsar:{n:'Al-Kautsar',ik:'🌊',q:1,k:'Surah pendek yang bisa dibaca setelah Al-Fatihah.',smb:'QS. Al-Kautsar 1–3, teks Tanzil.net',
  p:[['إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ','Innaa a‘thainaakal kautsar','Sungguh, Kami telah memberimu nikmat yang banyak.'],
  ['فَصَلِّ لِرَبِّكَ وَٱنْحَرْ','Fa shalli lirabbika wanhar','Maka sholatlah karena Tuhanmu dan berkurbanlah.'],
  ['إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ','Inna syaani-aka huwal abtar','Sungguh, orang yang membencimu, dialah yang terputus.']]},
 ikhlas:{n:'Al-Ikhlas',ik:'💎',q:1,k:'Surah pendek yang bisa dibaca setelah Al-Fatihah. Awali dengan basmalah.',smb:'QS. Al-Ikhlas 1–4, teks Tanzil.net',
  p:[['قُلْ هُوَ ٱللَّهُ أَحَدٌ','Qul huwallaahu ahad','Katakanlah, “Dialah Allah, Yang Maha Esa.'],
  ['ٱللَّهُ ٱلصَّمَدُ','Allaahush shamad','Allah tempat meminta segala sesuatu.'],
  ['لَمْ يَلِدْ وَلَمْ يُولَدْ','Lam yalid wa lam yuulad','Dia tidak beranak dan tidak diperanakkan,'],
  ['وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ','Wa lam yakul lahuu kufuwan ahad','dan tidak ada yang setara dengan Dia.”']]},
 nas:{n:'An-Nas',ik:'🛡️',q:1,k:'Surah pendek yang bisa dibaca setelah Al-Fatihah. Awali dengan basmalah.',smb:'QS. An-Nas 1–6, teks Tanzil.net',
  p:[['قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ','Qul a‘uudzu birabbin naas','Katakanlah, “Aku berlindung kepada Tuhan manusia,'],
  ['مَلِكِ ٱلنَّاسِ','Malikin naas','Raja manusia,'],
  ['إِلَٰهِ ٱلنَّاسِ','Ilaahin naas','Sembahan manusia,'],
  ['مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ','Min syarril waswaasil khannaas','dari kejahatan bisikan setan yang bersembunyi,'],
  ['ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ','Alladzii yuwaswisu fii shuduurin naas','yang berbisik ke dalam dada manusia,'],
  ['مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ','Minal jinnati wan naas','dari golongan jin dan manusia.”']]},
 rukuk:{n:'Bacaan Rukuk',ik:'🙇',x:3,k:'Dibaca 3 kali saat rukuk.',smb:'HR. Abu Dawud 870',
  p:[['سُبْحَانَ رَبِّيَ الْعَظِيمِ','Subhaana rabbiyal ‘azhiimi','Mahasuci Tuhanku Yang Mahaagung'],['وَبِحَمْدِهِ','wa bihamdih','dan segala puji bagi-Nya.']]},
 iktidal:{n:'Bacaan Iktidal',ik:'🧍',k:'Kalimat pertama dibaca saat bangkit dari rukuk, lanjutannya saat sudah berdiri tegak.',smb:'HR. Muslim dan Abu Dawud 846',
  p:[['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ','Sami‘allaahu liman hamidah','Allah mendengar orang yang memuji-Nya.'],
  ['رَبَّنَا لَكَ الْحَمْدُ','Rabbanaa lakal hamdu','Ya Tuhan kami, bagi-Mu segala puji,'],
  ['مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ','mil-as samaawaati wa mil-al ardhi','sepenuh langit dan sepenuh bumi,'],
  ['وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ','wa mil-a maa syi’ta min syai-im ba‘d','dan sepenuh apa saja yang Engkau kehendaki setelah itu.']]},
 sujud:{n:'Bacaan Sujud',ik:'🌙',x:3,k:'Dibaca 3 kali saat sujud.',smb:'HR. Abu Dawud 870',
  p:[['سُبْحَانَ رَبِّيَ الْأَعْلَى','Subhaana rabbiyal a‘laa','Mahasuci Tuhanku Yang Mahatinggi'],['وَبِحَمْدِهِ','wa bihamdih','dan segala puji bagi-Nya.']]},
 duduk:{n:'Duduk di Antara Dua Sujud',ik:'🪑',k:'Delapan permintaan yang indah dalam satu doa pendek.',smb:'HR. Ibnu Majah 898 dan Tirmidzi; lafal lengkap seperti yang umum diajarkan di Indonesia',
  p:[['رَبِّ اغْفِرْ لِي','Rabbighfir lii','Ya Tuhanku, ampunilah aku,'],['وَارْحَمْنِي','warhamnii','sayangilah aku,'],['وَاجْبُرْنِي','wajburnii','cukupkanlah kekuranganku,'],['وَارْفَعْنِي','warfa‘nii','angkatlah derajatku,'],['وَارْزُقْنِي','warzuqnii','berilah aku rezeki,'],['وَاهْدِنِي','wahdinii','berilah aku petunjuk,'],['وَعَافِنِي','wa ‘aafinii','sehatkanlah aku,'],['وَاعْفُ عَنِّي','wa‘fu ‘annii','dan maafkanlah aku.']]},
 tasyahud:{n:'Tasyahud (Tahiyat)',ik:'☝️',k:'Dibaca saat tasyahud awal dan tasyahud akhir. Telunjuk kanan menunjuk saat “illallaah”.',smb:'HR. Muslim, dari Ibnu Abbas',
  p:[['التَّحِيَّاتُ الْمُبَارَكَاتُ','Attahiyyaatul mubaarakaatush','Segala penghormatan, keberkahan,'],
  ['الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ','shalawaatuth thayyibaatu lillaah','rahmat, dan kebaikan adalah milik Allah.'],
  ['السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ','Assalaamu ‘alaika ayyuhan nabiyyu','Semoga keselamatan tercurah kepadamu, wahai Nabi,'],
  ['وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ','wa rahmatullaahi wa barakaatuh','juga rahmat Allah dan berkah-Nya.'],
  ['السَّلَامُ عَلَيْنَا','Assalaamu ‘alainaa','Semoga keselamatan tercurah kepada kami'],
  ['وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ','wa ‘alaa ‘ibaadillaahish shaalihiin','dan kepada hamba-hamba Allah yang saleh.'],
  ['أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ','Asyhadu allaa ilaaha illallaah','Aku bersaksi tidak ada tuhan selain Allah,'],
  ['وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ','wa asyhadu anna Muhammadar rasuulullaah','dan aku bersaksi Nabi Muhammad adalah utusan Allah.']]},
 shalawat:{n:'Shalawat Nabi',ik:'💚',k:'Lanjutan tasyahud. Pada tasyahud awal cukup potongan pertama, pada tasyahud akhir dibaca semuanya.',smb:'HR. Tirmidzi 3220 dan Bukhari; susunan lengkap seperti yang umum diajarkan di Indonesia',
  p:[['اللَّهُمَّ صَلِّ عَلَى {s}مُحَمَّدٍ','Allaahumma shalli ‘alaa {s}Muhammad','Ya Allah, limpahkan rahmat kepada {s}Nabi Muhammad'],
  ['وَعَلَى آلِ {s}مُحَمَّدٍ','wa ‘alaa aali {s}Muhammad','dan kepada keluarga {s}Nabi Muhammad,'],
  ['كَمَا صَلَّيْتَ عَلَى {s}إِبْرَاهِيمَ','kamaa shallaita ‘alaa {s}Ibraahiim','seperti Engkau beri rahmat kepada {s}Nabi Ibrahim'],
  ['وَعَلَى آلِ {s}إِبْرَاهِيمَ','wa ‘alaa aali {s}Ibraahiim','dan keluarga {s}Nabi Ibrahim.'],
  ['وَبَارِكْ عَلَى {s}مُحَمَّدٍ','wa baarik ‘alaa {s}Muhammad','Berkahilah {s}Nabi Muhammad'],
  ['وَعَلَى آلِ {s}مُحَمَّدٍ','wa ‘alaa aali {s}Muhammad','dan keluarga {s}Nabi Muhammad,'],
  ['كَمَا بَارَكْتَ عَلَى {s}إِبْرَاهِيمَ','kamaa baarakta ‘alaa {s}Ibraahiim','seperti Engkau berkahi {s}Nabi Ibrahim'],
  ['وَعَلَى آلِ {s}إِبْرَاهِيمَ','wa ‘alaa aali {s}Ibraahiim','dan keluarga {s}Nabi Ibrahim.'],
  ['فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ','fil ‘aalamiina innaka hamiidum majiid','Di seluruh alam, sungguh Engkau Maha Terpuji, Mahamulia.']]},
 lindung:{n:'Doa Sebelum Salam',ik:'☂️',extra:1,k:'Doa tambahan (sunnah) setelah shalawat, sebelum salam. Pelajari ini paling akhir.',smb:'HR. Muslim, dari Abu Hurairah',
  p:[['اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ','Allaahumma innii a‘uudzu bika min ‘adzaabi jahannam','Ya Allah, aku berlindung kepada-Mu dari siksa neraka Jahanam,'],
  ['وَمِنْ عَذَابِ الْقَبْرِ','wa min ‘adzaabil qabr','dari siksa kubur,'],
  ['وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ','wa min fitnatil mahyaa wal mamaat','dari cobaan hidup dan mati,'],
  ['وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ','wa min syarri fitnatil masiihid dajjaal','dan dari kejahatan fitnah Dajal.']]},
 salam:{n:'Salam',ik:'👋',k:'Dibaca sambil menoleh ke kanan, lalu dibaca lagi sambil menoleh ke kiri.',smb:'Lafal salam sholat',
  p:[['السَّلَامُ عَلَيْكُمْ','Assalaamu ‘alaikum','Semoga keselamatan'],['وَرَحْمَةُ اللَّهِ','wa rahmatullaah','dan rahmat Allah tercurah kepada kalian.']]},
 niatwudhu:{n:'Niat Wudhu',ik:'💧',k:'Niat ada di dalam hati saat mulai membasuh wajah. Lafal ini membantu hati berniat.',smb:'Lafal niat yang umum diajarkan di Indonesia',
  p:[['نَوَيْتُ الْوُضُوءَ','Nawaitul wudhuu-a','Aku berniat wudhu'],['لِرَفْعِ الْحَدَثِ الْأَصْغَرِ','liraf‘il hadatsil ashghari','untuk menghilangkan hadas kecil,'],['فَرْضًا لِلَّهِ تَعَالَى','fardhal lillaahi ta‘aalaa','wajib karena Allah Ta‘ala.']]},
 habiswudhu:{n:'Doa Setelah Wudhu',ik:'✨',k:'Dibaca setelah selesai membasuh kaki, menghadap kiblat bila bisa.',smb:'HR. Muslim dan Tirmidzi 55; penutupnya seperti yang umum diajarkan di Indonesia',
  p:[['أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ','Asyhadu allaa ilaaha illallaah','Aku bersaksi tidak ada tuhan selain Allah,'],
  ['وَحْدَهُ لَا شَرِيكَ لَهُ','wahdahuu laa syariika lah','Yang Maha Esa, tidak ada sekutu bagi-Nya,'],
  ['وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ','wa asyhadu anna Muhammadan ‘abduhuu wa rasuuluh','dan aku bersaksi Nabi Muhammad adalah hamba dan utusan-Nya.'],
  ['اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ','Allaahummaj‘alnii minat tawwaabiin','Ya Allah, jadikan aku orang yang bertobat,'],
  ['وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ','waj‘alnii minal mutathahhiriin','jadikan aku orang yang bersuci,'],
  ['وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ','waj‘alnii min ‘ibaadikash shaalihiin','dan jadikan aku hamba-Mu yang saleh.']]},
 ortu:{n:'Doa untuk Kedua Orang Tua',ik:'💛',utama:1,k:'Doa utama setelah sholat. Bacalah untuk Ayah dan Ibu setiap hari.',smb:'Bagian akhirnya dari QS. Al-Isra 24; lafal lengkap seperti yang umum diajarkan di Indonesia',
  p:[['رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ','Rabbighfir lii wa liwaalidayya','Ya Tuhanku, ampunilah aku dan kedua orang tuaku,'],['وَارْحَمْهُمَا','warhamhumaa','sayangilah mereka berdua'],['كَمَا رَبَّيَانِي صَغِيرًا','kamaa rabbayaanii shaghiiraa','seperti mereka merawatku ketika aku kecil.']]},
 istighfar:{n:'Istighfar',ik:'🌧️',x:3,k:'Dibaca 3 kali tepat setelah salam.',smb:'HR. Muslim, dari Tsauban',
  p:[['أَسْتَغْفِرُ اللَّهَ','Astaghfirullaah','Aku mohon ampun kepada Allah.']]},
 antassalam:{n:'Allahumma Antas Salam',ik:'🕊️',k:'Dibaca setelah istighfar.',smb:'HR. Muslim',
  p:[['اللَّهُمَّ أَنْتَ السَّلَامُ','Allaahumma antas salaam','Ya Allah, Engkaulah sumber keselamatan,'],['وَمِنْكَ السَّلَامُ','wa minkas salaam','dan dari-Mu datang keselamatan.'],['تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ','tabaarakta yaa dzal jalaali wal ikraam','Mahaberkah Engkau, Tuhan Yang memiliki keagungan dan kemuliaan.']]},
 tasbih:{n:'Tasbih',ik:'📿',x:33,k:'Dibaca 33 kali.',smb:'HR. Muslim',p:[['سُبْحَانَ اللَّهِ','Subhaanallaah','Mahasuci Allah.']]},
 tahmid:{n:'Tahmid',ik:'📿',x:33,k:'Dibaca 33 kali.',smb:'HR. Muslim',p:[['الْحَمْدُ لِلَّهِ','Alhamdulillaah','Segala puji bagi Allah.']]},
 takbirz:{n:'Takbir Dzikir',ik:'📿',x:33,k:'Dibaca 33 kali.',smb:'HR. Muslim',p:[['اللَّهُ أَكْبَرُ','Allaahu akbar','Allah Mahabesar.']]},
 tahlil:{n:'Tahlil',ik:'🌟',k:'Pelengkap hitungan ke-100 setelah tasbih, tahmid, dan takbir.',smb:'HR. Muslim',
  p:[['لَا إِلَهَ إِلَّا اللَّهُ','Laa ilaaha illallaah','Tidak ada tuhan selain Allah,'],['وَحْدَهُ لَا شَرِيكَ لَهُ','wahdahuu laa syariika lah','Yang Maha Esa, tidak ada sekutu bagi-Nya.'],['لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ','lahul mulku wa lahul hamd','Milik-Nya segala kerajaan dan segala puji,'],['وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','wa huwa ‘alaa kulli syai-in qadiir','dan Dia Mahakuasa atas segala sesuatu.']]},
 sapujagat:{n:'Doa Kebaikan Dunia Akhirat',ik:'🌍',q:1,k:'Dikenal sebagai doa sapu jagat.',smb:'QS. Al-Baqarah 201, teks Tanzil.net',
  p:[['رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً','Rabbanaa aatinaa fid dun-yaa hasanah','Ya Tuhan kami, berilah kami kebaikan di dunia,'],['وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً','wa fil aakhirati hasanah','kebaikan di akhirat,'],['وَقِنَا عَذَابَ ٱلنَّارِ','wa qinaa ‘adzaaban naar','dan lindungilah kami dari siksa neraka.']]}
};
// niat lima sholat
const WAKTU={subuh:['Subuh',2,'الصُّبْحِ رَكْعَتَيْنِ','Ushallii fardhash shubhi','rak‘ataini','dua'],zuhur:['Zuhur',4,'الظُّهْرِ أَرْبَعَ رَكَعَاتٍ','Ushallii fardhazh zhuhri','arba‘a raka‘aatim','empat'],asar:['Asar',4,'الْعَصْرِ أَرْبَعَ رَكَعَاتٍ','Ushallii fardhal ‘ashri','arba‘a raka‘aatim','empat'],magrib:['Magrib',3,'الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ','Ushallii fardhal maghribi','tsalaatsa raka‘aatim','tiga'],isya:['Isya',4,'الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ','Ushallii fardhal ‘isyaa-i','arba‘a raka‘aatim','empat']};
for(const [k,[n,r,ar,l1,l2,jm]] of Object.entries(WAKTU)){const [a1,...a2]=ar.split(' ');
 BACAAN['niat'+k]={n:'Niat Sholat '+n,ik:'🧭',k:'Niat ada di dalam hati bersamaan dengan takbir pertama. Lafal ini membantu hati berniat.',smb:'Lafal niat yang umum diajarkan di Indonesia',
  p:[['أُصَلِّي فَرْضَ '+a1,l1,`Aku berniat sholat wajib ${n}`],[a2.join(' '),l2,`${jm} rakaat,`],['مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً','mustaqbilal qiblati adaa-an','menghadap kiblat, tepat pada waktunya,'],['لِلَّهِ تَعَالَى','lillaahi ta‘aalaa','karena Allah Ta‘ala.']]}}
// rak hafalan, dari yang mudah
const RAK=[
 ['Mulai dari yang pendek',['takbir','rukuk','sujud','salam','iktidal','duduk']],
 ['Doa utama setelah sholat',['ortu','istighfar','antassalam','tahlil','sapujagat']],
 ['Al-Fatihah dan surah pendek',['fatihah','kautsar','ikhlas','nas']],
 ['Bacaan panjang',['tasyahud','shalawat','iftitah','lindung']],
 ['Wudhu',['niatwudhu','habiswudhu']],
 ['Niat lima sholat',['niatsubuh','niatzuhur','niatasar','niatmagrib','niatisya']]];
const HAFAL=RAK.flatMap(r=>r[1]);
// langkah wudhu: g = gambar, c = cara, b = bacaan, d = doa tambahan [arab, latin, arti]
const WUDHU=[
 {n:'Niat dan basmalah',g:'siap',w:1,c:['Pakai air yang bersih, buka keran secukupnya.','Ucapkan “Bismillaah”.','Niatkan di dalam hati untuk berwudhu.'],b:'niatwudhu'},
 {n:'Mencuci telapak tangan',g:'telapak',x:3,c:['Basuh kedua telapak tangan sampai pergelangan.','Gosok juga sela-sela jari.'],d:['اللَّهُمَّ احْفَظْ يَدَيَّ مِنْ مَعَاصِيكَ كُلِّهَا','Allaahummahfazh yadayya mim ma‘aashiika kullihaa','Ya Allah, jagalah kedua tanganku dari semua perbuatan dosa.']},
 {n:'Berkumur',g:'kumur',x:3,c:['Ambil air dengan tangan kanan.','Kumur sampai seluruh mulut bersih, lalu buang airnya.'],d:['اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ','Allaahumma a‘innii ‘alaa dzikrika wa syukrik','Ya Allah, bantulah aku mengingat-Mu dan bersyukur kepada-Mu.']},
 {n:'Membersihkan hidung',g:'hidung',x:3,c:['Hirup sedikit air ke hidung dengan pelan.','Keluarkan lagi airnya dengan bantuan tangan kiri.'],d:['اللَّهُمَّ أَرِحْنِي رَائِحَةَ الْجَنَّةِ','Allaahumma arihnii raa-ihatal jannah','Ya Allah, biarkan aku mencium harumnya surga.']},
 {n:'Membasuh wajah',g:'wajah',x:3,w:1,c:['Basuh dari tempat tumbuh rambut sampai bawah dagu.','Basuh juga dari telinga kanan sampai telinga kiri.','Saat mulai membasuh wajah, niat ada di dalam hati.'],d:['اللَّهُمَّ بَيِّضْ وَجْهِي يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ','Allaahumma bayyidh wajhii yauma tabyadhdhu wujuuhuw wa taswaddu wujuuh','Ya Allah, jadikan wajahku berseri pada hari ada wajah yang berseri dan ada yang muram.']},
 {n:'Membasuh tangan kanan',g:'tangankanan',x:3,w:1,c:['Basuh dari ujung jari sampai siku.','Pastikan sikunya ikut basah.'],d:['اللَّهُمَّ أَعْطِنِي كِتَابِي بِيَمِينِي','Allaahumma a‘thinii kitaabii biyamiinii','Ya Allah, berikanlah catatan amalku dari sebelah kananku.']},
 {n:'Membasuh tangan kiri',g:'tangankiri',x:3,w:1,c:['Basuh dari ujung jari sampai siku, sama seperti tangan kanan.'],d:['اللَّهُمَّ لَا تُعْطِنِي كِتَابِي بِشِمَالِي','Allaahumma laa tu‘thinii kitaabii bisyimaalii','Ya Allah, jangan berikan catatan amalku dari sebelah kiriku.']},
 {n:'Mengusap kepala',g:'kepala',w:1,c:['Basahi tangan, lalu usapkan ke kepala.','Kepala diusap, bukan dibasuh. Ikuti jumlah usapan yang diajarkan gurumu.'],d:['اللَّهُمَّ حَرِّمْ شَعْرِي وَبَشَرِي عَلَى النَّارِ','Allaahumma harrim sya‘rii wa basyarii ‘alan naar','Ya Allah, jauhkan rambut dan kulitku dari api neraka.']},
 {n:'Mengusap telinga',g:'telinga',c:['Telunjuk mengusap bagian dalam telinga.','Ibu jari mengusap bagian belakang telinga.'],d:['اللَّهُمَّ اجْعَلْنِي مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ','Allaahummaj‘alnii minal ladziina yastami‘uunal qaula fayattabi‘uuna ahsanah','Ya Allah, jadikan aku orang yang mendengar nasihat lalu mengikuti yang terbaik.']},
 {n:'Membasuh kaki',g:'kaki',x:3,w:1,c:['Kaki kanan dulu, lalu kaki kiri.','Basuh sampai mata kaki dan gosok sela-sela jari.'],d:['اللَّهُمَّ ثَبِّتْ قَدَمَيَّ عَلَى الصِّرَاطِ يَوْمَ تَزِلُّ فِيهِ الْأَقْدَامُ','Allaahumma tsabbit qadamayya ‘alash shiraathi yauma tazillu fiihil aqdaam','Ya Allah, kokohkan kedua kakiku di atas jembatan shirath pada hari kaki-kaki tergelincir.']},
 {n:'Doa setelah wudhu',g:'doa',c:['Matikan keran. Lakukan semuanya berurutan (tertib).','Angkat kedua tangan, lalu baca doa ini.'],b:'habiswudhu'}];
// gerakan sholat
const GERAK={
 niat:{n:'Berdiri dan niat',g:'berdiri',c:['Berdiri tegak menghadap kiblat.','Pandangan ke tempat sujud.','Niatkan sholatnya di dalam hati.']},
 takbir:{n:'Takbiratul ihram',g:'takbir',b:['takbir'],c:['Angkat kedua tangan setinggi telinga atau bahu.','Telapak tangan menghadap kiblat.','Setelah takbir ini, tidak boleh bicara atau bermain.']},
 sedekap:{n:'Berdiri bersedekap',g:'sedekap',c:['Tangan kanan di atas tangan kiri.','Letakkan di antara dada dan pusar, atau seperti yang diajarkan gurumu.','Pandangan tetap ke tempat sujud.']},
 rukuk:{n:'Rukuk',g:'rukuk',b:['rukuk'],tk:1,c:['Bungkukkan badan sampai punggung lurus.','Kedua tangan memegang lutut.','Diam sebentar dengan tenang (tumakninah).']},
 iktidal:{n:'Iktidal',g:'iktidal',b:['iktidal'],c:['Bangkit dari rukuk sambil mengangkat kedua tangan.','Berdiri tegak lagi, tangan lurus di samping badan.','Diam sebentar dengan tenang.']},
 sujud:{n:'Sujud',g:'sujud',b:['sujud'],tk:1,c:['Tujuh anggota badan menyentuh lantai: dahi dengan hidung, dua telapak tangan, dua lutut, dan ujung dua kaki.','Siku diangkat, jangan menempel di lantai.','Diam sebentar dengan tenang.']},
 duduk:{n:'Duduk di antara dua sujud',g:'iftirasy',b:['duduk'],tk:1,c:['Duduk di atas telapak kaki kiri.','Telapak kaki kanan ditegakkan, jarinya menghadap kiblat.','Kedua tangan di atas paha.']},
 awal:{n:'Tasyahud awal',g:'tasyahud',b:['tasyahud','shalawat'],pot:1,tk:1,c:['Duduknya sama seperti duduk di antara dua sujud.','Telunjuk kanan menunjuk saat membaca “illallaah”.','Setelah ini, berdiri untuk rakaat ketiga.']},
 akhir:{n:'Tasyahud akhir',g:'tawarruk',b:['tasyahud','shalawat'],tk:1,c:['Duduk di lantai. Kaki kiri keluar dari bawah kaki kanan.','Telapak kaki kanan tetap ditegakkan.','Telunjuk kanan menunjuk saat membaca “illallaah”.']},
 salam:{n:'Salam',g:'salam',b:['salam'],c:['Menoleh ke kanan sambil membaca salam.','Lalu menoleh ke kiri sambil membaca salam lagi.','Sholat selesai. Alhamdulillah!']}};
const URUT_GERAK=['niat','takbir','sedekap','rukuk','iktidal','sujud','duduk','awal','akhir','salam'];
// susun langkah lengkap satu sholat
function langkahSholat(w){const R=WAKTU[w][1],L=[],t=(k,r,o={})=>L.push({...GERAK[k],...o,r});
 t('niat',1,{b:['niat'+w]});t('takbir',1);
 for(let r=1;r<=R;r++){
  t('sedekap',r,{b:r===1?['iftitah','fatihah','ikhlas']:r===2?['fatihah','kautsar']:['fatihah'],surah:r<3,n:r===1?'Berdiri bersedekap':'Berdiri rakaat ke-'+r});
  t('rukuk',r);t('iktidal',r);t('sujud',r,{n:'Sujud pertama'});t('duduk',r);t('sujud',r,{n:'Sujud kedua'});
  if(r===2&&R>2)t('awal',r);if(r===R){t('akhir',r);t('salam',r)}}
 return L}
const SESUDAH=[
 {n:'Istighfar',b:'istighfar',c:['Tetap duduk dengan tenang.','Baca 3 kali.']},
 {n:'Doa keselamatan',b:'antassalam',c:['Baca satu kali dengan pelan.']},
 {n:'Tasbih 33 kali',b:'tasbih',hit:33,c:['Ketuk butir tasbih setiap kali kamu membaca.']},
 {n:'Tahmid 33 kali',b:'tahmid',hit:33,c:['Ketuk butir tasbih setiap kali kamu membaca.']},
 {n:'Takbir 33 kali',b:'takbirz',hit:33,c:['Ketuk butir tasbih setiap kali kamu membaca.']},
 {n:'Tahlil',b:'tahlil',c:['Ini melengkapi hitungan menjadi 100.']},
 {n:'Doa untuk kedua orang tua',b:'ortu',c:['Angkat kedua tangan.','Bayangkan wajah Ayah dan Ibu, lalu doakan dengan sungguh-sungguh.'],ut:1},
 {n:'Doa kebaikan dunia akhirat',b:'sapujagat',c:['Setelah itu, kamu boleh berdoa dengan bahasamu sendiri.','Tutup dengan “aamiin”.']}];
const STIKER=['🕌','🌙','⭐','🕋','📿','📖','🏮','💧','🌴','🐪','🕊️','🌹','🍯','🥛','🍇','🌿','🐝','🐜','🐋','🦁','🐘','🦋','🌈','☀️','⛰️','🌊','🌻','🍉','🫒','🎁','🚀','💎'];
