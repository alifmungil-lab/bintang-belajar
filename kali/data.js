// nama|badan|warna|atas|mata|mulut|pola
const M=s=>s.split('|').map((x,i)=>i===4?+x:x);
const PULAU=[
 {n:'Hutan Daun',t:'Perkalian 2, 5, dan 10',tb:[2,5,10],lv:[
  {m:M('Bulbu|gumpal|#6fcf4a|daun|2|senyum|perut'),t:'Perkalian 2',f:[2]},{m:M('Lumo|telur|#f2a53a|telinga|2|tawa|perut'),t:'Perkalian 5',f:[5]},{m:M('Jamuri|kotak|#e8574f|rambut|2|oh|titik'),t:'Perkalian 10',f:[10]},{m:M('Kikuk|duri|#4fb0a0|antena|1|senyum|polos'),t:'Campuran 2, 5, 10',f:[2,5,10]},{m:M('Raja Rimba|gumpal|#3f9e58|mahkota|4|taring|garis'),t:'Campuran 2, 5, 10',f:[2,5,10],boss:1}]},
 {n:'Pantai Karang',t:'Perkalian 3 dan 4',tb:[3,4],lv:[
  {m:M('Bubu|tetes|#3bb6ee|sirip|2|senyum|perut'),t:'Perkalian 3',f:[3]},{m:M('Capito|kotak|#ff7a5c|antena|2|tawa|titik'),t:'Perkalian 4',f:[4]},{m:M('Gurila|gumpal|#b478e8|rambut|3|oh|titik'),t:'Campuran 3 dan 4',f:[3,4]},{m:M('Ombaki|hantu|#35cfc0|sirip|1|lidah|garis'),t:'Campuran 2 sampai 5',f:[2,3,4,5]},{m:M('Raja Karang|duri|#f2607d|mahkota|4|taring|titik'),t:'Campuran 2 sampai 5',f:[2,3,4,5],boss:1}]},
 {n:'Gua Kristal',t:'Perkalian 6 dan 7',tb:[6,7],lv:[
  {m:M('Kilau|telur|#58d0f0|kristal|2|senyum|polos'),t:'Perkalian 6',f:[6]},{m:M('Gelapi|hantu|#8a6cf0|telinga|3|tawa|perut'),t:'Perkalian 7',f:[7]},{m:M('Batuni|kotak|#9aa3c4|kristal|1|oh|garis'),t:'Campuran 6 dan 7',f:[6,7]},{m:M('Kelelo|awan|#d268d8|telinga|2|taring|polos'),t:'Campuran 3 sampai 7',f:[3,4,6,7]},{m:M('Raja Kristal|tetes|#4a7cf0|mahkota|4|taring|garis'),t:'Campuran 3 sampai 7',f:[3,4,6,7],boss:1}]},
 {n:'Gunung Api',t:'Perkalian 8 dan 9',tb:[8,9],lv:[
  {m:M('Percik|tetes|#ff9a2e|api|2|tawa|perut'),t:'Perkalian 9',f:[9]},{m:M('Magmo|gumpal|#e2483d|api|1|taring|titik'),t:'Perkalian 8',f:[8]},{m:M('Arango|duri|#6b5470|tanduk|2|oh|polos'),t:'Campuran 8 dan 9',f:[8,9]},{m:M('Lavaro|kotak|#f56b2a|tanduk|3|lidah|garis'),t:'Campuran 6 sampai 9',f:[6,7,8,9]},{m:M('Raja Lava|duri|#d8343f|mahkota|4|taring|garis'),t:'Semua perkalian',f:[2,3,4,5,6,7,8,9],boss:1}]},
 {n:'Kota Awan',t:'Bersusun tanpa menyimpan',susun:1,lv:[
  {m:M('Kapuko|awan|#a9cdfc|antena|2|senyum|polos'),t:'Puluhan, contoh 30 × 4',g:['puluhan'],q:7},{m:M('Angino|hantu|#8fe0d8|rambut|2|oh|perut'),t:'Menguraikan bilangan',g:['urai'],q:4},{m:M('Balono|telur|#ff8fae|antena|2|tawa|titik'),t:'Bersusun dipandu',g:['tanpa:pandu'],q:4},{m:M('Pelangi|awan|#ffc13d|telinga|3|lidah|garis'),t:'Bersusun, isi sendiri',g:['tanpa:sendiri','tanpa2:sendiri'],q:4},{m:M('Raja Awan|awan|#7fa8f8|mahkota|4|taring|polos'),t:'Campuran tanpa menyimpan',g:['puluhan','urai','tanpa:pandu','tanpa2:sendiri','tanpa2:sendiri','puluhan'],q:6,boss:1}]},
 {n:'Negeri Permen',t:'Bersusun dengan menyimpan',susun:1,lv:[
  {m:M('Lolipo|gumpal|#ff7fb8|permen|2|senyum|perut'),t:'Menguraikan bilangan',g:['urai2'],q:4},{m:M('Donato|telur|#c98a5a|permen|2|tawa|titik'),t:'Menyimpan dipandu, mudah',g:['simpan1:pandu'],q:4},{m:M('Jelino|hantu|#6fdc8c|antena|1|lidah|polos'),t:'Menyimpan dipandu',g:['simpan:pandu'],q:4},{m:M('Gulali|awan|#f9a0e0|rambut|2|oh|polos'),t:'Menyimpan, isi sendiri',g:['simpan1:sendiri','simpan:sendiri'],q:4},{m:M('Ratu Gula|tetes|#f0579a|mahkota|4|taring|titik'),t:'Campuran menyimpan',g:['simpan1:pandu','simpan:sendiri','simpan:pandu','simpan:sendiri','simpan:sendiri'],q:5,boss:1}]},
 {n:'Istana Bintang',t:'Bersusun sampai ratusan',susun:1,lv:[
  {m:M('Kometo|tetes|#ffb52e|bintang|2|tawa|polos'),t:'Ratusan tanpa menyimpan',g:['ratus:pandu'],q:3},{m:M('Bulana|gumpal|#c9d2f2|bintang|2|senyum|titik'),t:'Ratusan, isi sendiri',g:['ratus:sendiri'],q:3},{m:M('Nebula|awan|#9a62e8|antena|3|oh|perut'),t:'Ratusan menyimpan, dipandu',g:['ratus2:pandu'],q:3},{m:M('Orbito|duri|#3fc4d8|bintang|1|lidah|polos'),t:'Ratusan menyimpan, sendiri',g:['ratus2:sendiri'],q:3},{m:M('Raja Galaksi|gumpal|#5b45c9|mahkota|4|taring|titik'),t:'Ujian semua bersusun',g:['tanpa2:sendiri','simpan:sendiri','ratus:sendiri','simpan:sendiri','ratus2:sendiri'],q:5,boss:1}]}
];
const SET=[
 ['Sahabat laut','🐬 Lumba-lumba|🐙 Gurita|🐢 Penyu|🦀 Kepiting|🐠 Ikan hias|🐳 Paus|🦈 Hiu|🧜 Putri duyung'],
 ['Hewan hutan','🐯 Harimau|🦧 Orangutan|🐘 Gajah|🦏 Badak|🦚 Merak|🦎 Kadal|🐒 Monyet|🦌 Rusa'],
 ['Langit dan ruang angkasa','🚀 Roket|🛸 Piring terbang|🌙 Bulan|☄️ Komet|🪐 Planet|👩‍🚀 Astronaut|🌈 Pelangi|🌟 Bintang'],
 ['Jajanan enak','🍧 Es serut|🍢 Sate|🍜 Mi kuah|🥥 Es kelapa|🍩 Donat|🍉 Semangka|🧋 Es boba|🎂 Kue ulang tahun'],
 ['Ayo bermain','⚽ Bola|🪁 Layang-layang|🛹 Papan luncur|🎨 Cat lukis|🎸 Gitar|🥁 Drum|🎡 Bianglala|🏆 Piala'],
 ['Negeri dongeng','🐉 Naga|🦄 Unicorn|🏰 Istana|🔮 Bola ajaib|👑 Mahkota|🧚 Peri|🗝️ Kunci rahasia|💎 Permata']
].map(([n,s])=>({n,it:s.split('|').map(x=>{const k=x.indexOf(' ');return {e:x.slice(0,k),n:x.slice(k+1)}})}));
const STIK=SET.flatMap((s,i)=>s.it.map((x,j)=>({...x,set:i,id:i*8+j})));
const EMAS=['🥉','🥈','🥇','🏅','🎖️','🏆'];
const MISI=[
 {id:'benar',ic:'🎯',n:20,t:'Jawab 20 langkah soal dengan benar'},
 {id:'menang',ic:'⚔️',n:2,t:'Taklukkan 2 monster'},
 {id:'susun',ic:'🧱',n:3,t:'Selesaikan 3 soal bersusun'},
 {id:'runtun',ic:'🔥',n:6,t:'Jawab 6 langkah benar beruntun',max:1},
 {id:'kilat',ic:'⚡',n:1,t:'Main Kilat 60 Detik satu kali'},
 {id:'sulit',ic:'💪',n:1,t:'Selesaikan Latihan Jagoan satu kali'},
 {id:'bintang',ic:'⭐',n:3,t:'Dapatkan 3 bintang dari satu monster',max:1}
];
