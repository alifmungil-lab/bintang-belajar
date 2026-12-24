// Isi permainan: panggung, pola pukulan, tarian, lagu piano, stiker, misi.
const TEMPAT=[
 {n:'Taman Kota',l:['t1','t2'],j:'Lagu pop anak',f:'Lagu pop punya ketukan yang rata: satu, dua, tiga, empat. Drum besar berbunyi di hitungan satu dan tiga.'},
 {n:'Pantai',l:['p1','p2'],j:'Lagu pantai dan keroncong',f:'Keroncong adalah musik khas Indonesia. Gitar kecilnya dipetik cepat bergantian dan terdengar seperti “crong, crong”.'},
 {n:'Pasar Malam',l:['m1','m2'],j:'Lagu dangdut',f:'Dangdut mendapat namanya dari bunyi gendang: “dang” dan “dut”. Suling sering memainkan lagunya.'},
 {n:'Pendopo',l:['g1','g2'],j:'Lagu bergaya gamelan',f:'Gamelan dimainkan banyak orang bersama-sama. Saron memainkan lagunya, dan gong besar menandai akhir putaran.'},
 {n:'Panggung Bulan',l:['l1','l2'],j:'Musik robot',f:'Musik elektronik dibuat dengan mesin dan komputer. Lagu di aplikasi ini juga dibunyikan oleh komputer, lho!'},
 {n:'Stadion',l:['r1','r2'],j:'Lagu rock',f:'Musik rock memakai gitar listrik dan drum yang kuat. Temponya sering cepat dan penuh semangat.'}];
const DARI={};TEMPAT.forEach((t,i)=>t.l.forEach(k=>DARI[k]=i));
const TINGKAT=[{n:'Mudah',lj:2,jt:2.1,tol:.2},{n:'Sedang',lj:3,jt:1.8,tol:.17},{n:'Ramai',lj:4,jt:1.55,tol:.15}];
// 1 tum, 2 tak, 3 cing, 4 tong, T = tepuk (pad mana saja). a=1+3 b=2+3 c=1+4 d=2+4 dipukul bersama
const GANDA={a:[1,3],b:[2,3],c:[1,4],d:[2,4]};
const POLA=[
 [['1...2...','1...2...','1.1.2...','1...T...'],['1.1.2...','1...2.2.','1.1.2...','2.2.T...'],['2...1...','2...1.1.','2...1...','1.1.T...']],
 [['1...2.3.','1.1.2...','1...2.3.','3.3.T...'],['1.3.2.3.','1.1.2...','1.3.2.3.','2.2.T...'],['3...3.1.','2...1.1.','3...3.1.','2.2.2.T.'],['1.2.3...','1.2.3...','1.2.3.2.','1...T...']],
 [['1.4.2.4.','1.142...','1.3.2.3.','4.44T...'],['a...b...','1.1.2.4.','a...b...','2.2.4.T.'],['1.142.4.','3.3.d...','1.142.4.','1.2.3.4.'],['c.4.2.44','1.1.b...','c.4.2.44','2.22T.T.'],['1.2.3.4.','4.3.2.1.','1.13b...','2.2.T.T.']]];
// peta pukulan satu lagu: [{t: langkah 1/8, j: jalur atau 0 untuk tepuk}]
function petaPukul(k,tk){const L=LAGU[k],P=POLA[tk],g=Object.keys(LAGU).indexOf(k),ur=[0,1,0,2,1,2,0,1],N=[];const lap=2,bar=L.nada.length*lap;
  for(let b=0;b<bar;b++){const fr=ur[Math.floor(b/4)%8],p=P[(fr+g+(tk>0&&b>=32?1:0))%P.length][b%4];if(b===bar-1){N.push({t:b*8,j:1});N.push({t:b*8+4,j:0});break}
    [...p].forEach((c,i)=>{if(c==='.')return;const t=b*8+i;if(c==='T')N.push({t,j:0});else if(GANDA[c])GANDA[c].forEach(j=>N.push({t,j}));else N.push({t,j:+c})})}
  return N}
const JALUR=[{n:'TUM',c:'#ffb81f',k:'tum'},{n:'TAK',c:'#1fb5c4',k:'tak'},{n:'CING',c:'#ff6f91',k:'cing'},{n:'TONG',c:'#5cc05a',k:'tong'}];

// ---------- tarian: 8 bagian × 8 hitungan ----------
const TARIAN=[
 {n:'Langkah Ceria',l:'t1',p:0,b:'Fokus pada gerakan kaki',g:['jalan,pinggang','jalan,pinggang','samping,pinggang','samping,pinggang','tekuk,pinggang','tekuk,pinggang','jalan,pinggang','samping,pinggang']},
 {n:'Ayun Lenganmu',l:'t2',p:0,b:'Fokus pada ayunan lengan',g:['diam,ayun','diam,ayun','diam,rentang','diam,rentang','diam,atas','diam,lambai','diam,tepuk','diam,atas']},
 {n:'Kaki dan Tangan',l:'p1',p:1,b:'Kombinasi langkah dan lengan',g:['jalan,ayun','jalan,ayun','samping,rentang','samping,rentang','tumit,tepuk','tumit,tepuk','tekuk,atas','jalan,ayun']},
 {n:'Kepak Burung Camar',l:'p2',p:1,b:'Gerakan lebar dan lembut',g:['samping,sayap','samping,sayap','diam,kincir','silang,rentang','silang,rentang','tekuk,sayap','samping,lambai','diam,kincir']},
 {n:'Joget Komidi Putar',l:'m1',p:2,b:'Goyang lincah, lutut lentur',g:['tekuk,pinggang','tekuk,ayun','samping,tepuk','tumit,satu','tumit,satu','samping,lambai','putar,pinggang','tekuk,atas']},
 {n:'Gerak Pendopo',l:'g1',p:3,b:'Pelan, tegak, dan seimbang',g:['tekuk,silang','samping,rentang','silang,sayap','tekuk,satu','samping,silang','silang,rentang','putar,sayap','tekuk,rentang']},
 {n:'Robot Melompat',l:'l1',p:4,b:'Lompatan kecil dan berputar',g:['jalan,rentang','lompat,pinggang','jalan,rentang','lompat,atas','tumit,ayun','buka,atas','putar,rentang','lompat,tepuk']},
 {n:'Pesta Stadion',l:'r1',p:5,b:'Paling bersemangat!',g:['buka,atas','jalan,ayun','tendang,tepuk','buka,atas','lompat,lambai','tendang,satu','samping,kincir','buka,tepuk']}];

// ---------- lagu piano (domain publik). x- dua ketuk, x/ setengah, x. satu setengah; , nada rendah; ' nada tinggi ----------
const PIANO=[
 {n:'Mary Had a Little Lamb',a:'Lagu anak dari Amerika, abad ke-19',bpm:108,s:"3 2 1 2 3 3 3-|2 2 2- 3 5 5-|3 2 1 2 3 3 3 3|2 2 3 2 1-"},
 {n:'Twinkle Twinkle Little Star',a:'Melodi rakyat Prancis, abad ke-18',bpm:104,s:"1 1 5 5 6 6 5-|4 4 3 3 2 2 1-|5 5 4 4 3 3 2-|5 5 4 4 3 3 2-|1 1 5 5 6 6 5-|4 4 3 3 2 2 1-"},
 {n:'London Bridge',a:'Lagu permainan dari Inggris',bpm:112,s:"5. 6/ 5 4 3 4 5-|2 3 4- 3 4 5-|5. 6/ 5 4 3 4 5-|2- 5- 3 1-"},
 {n:'Lightly Row',a:'Melodi rakyat Jerman',bpm:116,s:"5 3 3- 4 2 2-|1 2 3 4 5 5 5-|5 3 3- 4 2 2-|1 3 5 5 1-|2 2 2 2 2 3 4-|3 3 3 3 3 4 5-|5 3 3- 4 2 2-|1 3 5 5 1-"},
 {n:'Ode to Joy',a:'Karya Ludwig van Beethoven, 1824',bpm:116,s:"3 3 4 5 5 4 3 2|1 1 2 3 3. 2/ 2-|3 3 4 5 5 4 3 2|1 1 2 3 2. 1/ 1-"},
 {n:'Row, Row, Row Your Boat',a:'Lagu anak dari Amerika, abad ke-19',bpm:108,s:"1. 1. 1 2/ 3.|3 2/ 3 4/ 5-|1'/ 1'/ 1'/ 5/ 5/ 5/|3/ 3/ 3/ 1/ 1/ 1/|5 4/ 3 2/ 1-"},
 {n:'Frère Jacques',a:'Lagu rakyat Prancis',bpm:116,s:"1 2 3 1 1 2 3 1|3 4 5- 3 4 5-|5/ 6/ 5/ 4/ 3 1|5/ 6/ 5/ 4/ 3 1|1 5, 1- 1 5, 1-"},
 {n:'Old MacDonald',a:'Lagu rakyat Amerika',bpm:120,s:"1 1 1 5, 6, 6, 5,-|3 3 2 2 1-|5, 1 1 1 5, 6, 6, 5,-|3 3 2 2 1-|5,/ 5,/ 1 1 1 5,/ 5,/ 1 1 1|1 1 1 5, 6, 6, 5,-|3 3 2 2 1-"}];
const TUTS=['5,','6,','7,','1','2','3','4','5','6','7',"1'"],NOT={'5,':-5,'6,':-3,'7,':-1,1:0,2:2,3:4,4:5,5:7,6:9,7:11,"1'":12};
const SOLFA={1:'do',2:'re',3:'mi',4:'fa',5:'sol',6:'la',7:'si'},WN={1:'#e8364a',2:'#ff8a1f',3:'#e6a400',4:'#3f9e55',5:'#1c8fa8',6:'#3f63c9',7:'#a0459b'};
PIANO.forEach(p=>{p.b=p.s.split('|').map(b=>b.split(' ').map(x=>{const m=x.match(/^(\d[,']?)([-.\/]?)$/);return {k:m[1],d:{'-':2,'.':1.5,'/':.5,'':1}[m[2]]}}));p.nt=p.b.flat()});
const angka=k=>`<span class="nt${k[1]===','?' rd':k[1]==="'"?' tg':''}">${k[0]}</span>`;

// ---------- stiker: 6 halaman × 8 ----------
const HSET=[
 {n:'Alat Musik Nusantara',w:'#ffe2b8',al:['angklung','gendang','gong','suling','saron','tifa','rebana','sasando'],nm:['Angki','Dang Dut','Gonggong','Lili Suling','Saronita','Tifano','Reba','Sasa']},
 {n:'Alat Musik Band',w:'#cfeef2',al:['gitar','drum','pianika','terompet','biola','marakas','tamborin','lonceng'],nm:['Gito','Dum Dum','Pia','Pet Pet','Bibi Biola','Kresek','Cring','Ding Dong']},
 {n:'Band Rimba',w:'#d5f0c8',it:[['harimau','Raga','#1c8fa8','kacamata','gitar'],['gajah','Bona','#ffb81f','','drum'],['monyet','Kiki','#e8364a','topi','marakas'],['singa','Leo','#5b4bb5','mahkota','terompet'],['koala','Kola','#24a36b','','suling'],['rubah','Rubi','#1c8fa8','bunga','biola'],['hantu','Uhu','#ffb81f','','pianika'],['panda','Pandu','#e8364a','headphone','tamborin']]},
 {n:'Band Kampung',w:'#ffd9dc',it:[['ayam','Jago','#1c8fa8','','terompet'],['bebek','Wek Wek','#e8364a','topi','drum'],['sapi','Momo','#24a36b','bunga','lonceng'],['kucing','Meong','#5b4bb5','kacamata','gitar'],['kelinci','Cici','#ff6f91','','angklung'],['katak','Kung Kong','#ffb81f','pita','gendang'],['beruang','Bubu','#e8364a','','rebana'],['penguin','Pingu Pung','#ff8a1f','pesta','marakas']]},
 {n:'Penari Lincah',w:'#e3dbfa',it:[['kelinci','Loli Lompat','#24a36b','pita','','buka,atas','#d9b48f'],['kucing','Manis','#ff6f91','bunga','','tendang,satu','#8b8794'],['katak','Hop Hop','#e8364a','headphone','','tekuk,sayap','#2fa88f'],['rubah','Rara','#ffb81f','','','silang,lambai','#c78a3a'],['bebek','Bebi','#1c8fa8','pita','','tumit,rentang','#ffe58a'],['panda','Puput','#5b4bb5','bunga','','jalan,ayun'],['monyet','Momon','#ff8a1f','pesta','','tendang,lambai','#c08a5a'],['penguin','Pipin','#e8364a','','','samping,rentang','#3f63c9']]},
 {n:'Bintang Panggung',w:'#ffeeaa',it:[['singa','Raja Rock','#2b1b33','kacamata','','buka,satu','#f2a65a'],['harimau','Mia Mic','#ff6f91','mahkota','','tumit,satu','#ffd08a'],['gajah','Gaga','#5b4bb5','bintang','','tekuk,atas','#c9a4d4'],['beruang','Beben','#24a36b','headphone','','tekuk,tepuk','#6f4a35'],['koala','Koko','#ffb81f','bintang','','jalan,satu','#7fb0c9'],['ayam','Kokok','#e8364a','mahkota','','buka,sayap','#ff9a6b'],['sapi','Susi','#ff6f91','pita','','samping,lambai'],['hantu','Hoot','#1c8fa8','headphone','','diam,atas','#4f8f7a']]}];
const STIK=HSET.flatMap((h,i)=>[...Array(8)].map((_,j)=>h.al?{id:i*8+j,set:i,n:h.nm[j],al:h.al[j]}:(([s,n,b,t,a,g,c])=>({id:i*8+j,set:i,n,o:{s,b,t,a,c,g:g||'diam,pinggang'}}))(h.it[j])));
const gambarStiker=(q,o={})=>q.al?alatHidup(q.al):tokoh({...q.o,diam:1,...o});
const PIALA=['🥁','🎺','🎸','🎹','🎻','🏆'];
const MISI=[
 {id:'irama',ic:'🥁',t:'Mainkan 2 lagu di Panggung Irama',n:2},{id:'pas',ic:'🎯',t:'Buat 40 pukulan Pas',n:40},
 {id:'tari',ic:'💃',t:'Ikuti 1 tarian sampai selesai',n:1},{id:'susun',ic:'🩰',t:'Tampilkan tarian susunanmu',n:1},{id:'tebak',ic:'👀',t:'Mainkan Tebak Gerak',n:1},
 {id:'lagu',ic:'🎼',t:'Pentaskan lagu buatanmu',n:1},{id:'piano',ic:'🎹',t:'Mainkan 1 lagu di Piano Angka',n:1},{id:'telinga',ic:'👂',t:'Jawab 6 soal Telinga Tajam dengan benar',n:6}];
const BULU=['','#f7a8b8','#8ecae6','#c3a6e8','#a7d49b'],BAJU=['#e8364a','#1c8fa8','#ffb81f','#24a36b','#5b4bb5','#ff6f91'];
const KOSTUM=[['','Tanpa topi',0],['headphone','Headphone',3],['topi','Topi',9],['kacamata','Kacamata',16],['bunga','Mahkota bunga',24],['pita','Pita',34],['pesta','Topi pesta',46],['bintang','Bando bintang',60],['mahkota','Mahkota',78]];
