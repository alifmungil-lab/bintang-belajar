const BABAK=['Para nabi pertama','Keluarga Nabi Ibrahim','Sabar dan berani','Raja dan utusan','Menuju nabi terakhir'];
const HADIS={B:'HR Bukhari',M:'HR Muslim'};
const PANGKAT=[[0,'Pendengar Kisah'],[3,'Pembaca Rajin'],[8,'Penjelajah Kisah'],[14,'Penjaga Lentera'],[20,'Pencerita Hebat'],[25,'Sahabat 25 Nabi']];
const HARGA=20;
const SSET=[
 {n:'Hewan dalam kisah',c:'#cfe8d6',it:[['hudhud','Burung hud-hud'],['semut','Semut'],['unta','Unta'],['paus','Ikan besar'],['domba','Domba'],['sapi','Sapi gemuk'],['gajah','Gajah'],['jerapah','Jerapah']]},
 {n:'Langit dan sahabat kecil',c:'#cfdcf7',it:[['matahari','Matahari'],['bulan','Bulan'],['sebelas','Sebelas bintang'],['burung','Burung'],['merpati','Merpati'],['belalang','Belalang emas'],['ikan','Ikan'],['kuda','Kuda']]},
 {n:'Tumbuhan',c:'#fbe6b4',it:[['kurma','Pohon kurma'],['pohon','Pohon rindang'],['labu','Labu'],['gandum','Gandum'],['anggur','Anggur'],['bunga','Bunga'],['kurmabuah','Buah kurma'],['daun','Daun']]},
 {n:'Bangunan',c:'#f7d3cc',it:[['kabah','Ka’bah'],['masjid','Masjid'],['masjidaqsa','Masjidil Aqsa'],['istana','Istana'],['rumahbatu','Rumah batu'],['benteng','Benteng'],['tenda','Tenda'],['sumur','Sumur']]},
 {n:'Benda bersejarah',c:'#e2d6f3',it:[['bahtera','Kapal Nabi Nuh'],['perahu','Perahu'],['kitab','Kitab'],['timbangan','Timbangan'],['tongkat','Tongkat'],['lentera','Lentera'],['zirah','Baju besi'],['takhta','Singgasana']]}];
const STIK=SSET.flatMap((s,i)=>s.it.map(([g,n],j)=>({id:i*8+j,g,n,c:s.c,set:i})));
const MISI=[
 {id:'kisah',ic:'📖',n:1,t:'Baca 1 kisah sampai kuisnya selesai'},{id:'halaman',ic:'🏮',n:8,t:'Baca 8 halaman cerita'},{id:'siapa',ic:'🤔',n:1,t:'Main Nabi Siapa? satu kali'},
 {id:'jodoh',ic:'🧩',n:1,t:'Main Jodohkan satu kali'},{id:'urut',ic:'🔢',n:1,t:'Main Urutan Nabi satu kali'},{id:'campur',ic:'💡',n:1,t:'Selesaikan Kuis Campur satu kali'},
 {id:'kata',ic:'🔤',n:3,t:'Ketuk 3 kata berwarna untuk membaca artinya'},{id:'tiga',ic:'⭐',n:1,t:'Dapatkan 3 bintang di satu kuis'}];
