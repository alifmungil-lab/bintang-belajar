// Kosakata & kalimat Bahasa Inggris pemula (kelas 1-3 SD).
// Format kata: "english|indonesia|gambar|tanda"  gambar: emoji, c:#warna, s:bentuk, t:teks
// tanda: p = jamak (These are...), m = tak terhitung (This is ...)
window.TOPICS = [
{k:'colors',n:'Colors',id:'Warna',ic:'🎨',col:'#ff5a5f',frame:'The color is ___.',
 w:`red|merah|c:#e8333a
blue|biru|c:#2b7de9
yellow|kuning|c:#ffd21f
green|hijau|c:#1fa95b
orange|oranye|c:#ff8a1c
purple|ungu|c:#8e44c9
pink|merah muda|c:#ff8fc4
brown|cokelat|c:#8b5a2b
black|hitam|c:#222222
white|putih|c:#ffffff
gray|abu-abu|c:#9aa0a6`,
 s:`The sky is blue.|Langit berwarna biru.|🌤️
The apple is red.|Apelnya berwarna merah.|🍎
The banana is yellow.|Pisangnya berwarna kuning.|🍌
I like green.|Aku suka warna hijau.|💚
My bag is black.|Tasku berwarna hitam.|🎒
The milk is white.|Susunya berwarna putih.|🥛`},

{k:'numbers',n:'Numbers',id:'Angka',ic:'🔢',col:'#2b7de9',
 w:`one|satu|t:1
two|dua|t:2
three|tiga|t:3
four|empat|t:4
five|lima|t:5
six|enam|t:6
seven|tujuh|t:7
eight|delapan|t:8
nine|sembilan|t:9
ten|sepuluh|t:10
eleven|sebelas|t:11
twelve|dua belas|t:12
thirteen|tiga belas|t:13
fourteen|empat belas|t:14
fifteen|lima belas|t:15
sixteen|enam belas|t:16
seventeen|tujuh belas|t:17
eighteen|delapan belas|t:18
nineteen|sembilan belas|t:19
twenty|dua puluh|t:20`,
 s:`I have two eyes.|Aku punya dua mata.|👀
I see three birds.|Aku melihat tiga burung.|🐦🐦🐦
I am eight years old.|Umurku delapan tahun.|🎂
I have ten fingers.|Aku punya sepuluh jari.|🖐️🖐️
There are five ducks.|Ada lima bebek.|🦆`},

{k:'animals',n:'Animals',id:'Hewan',ic:'🐶',col:'#1fa95b',
 w:`cat|kucing|🐱
dog|anjing|🐶
bird|burung|🐦
fish|ikan|🐟
cow|sapi|🐮
chicken|ayam|🐔
duck|bebek|🦆
horse|kuda|🐴
rabbit|kelinci|🐰
elephant|gajah|🐘
monkey|monyet|🐵
lion|singa|🦁
tiger|harimau|🐯
frog|katak|🐸
snake|ular|🐍
goat|kambing|🐐
bear|beruang|🐻
giraffe|jerapah|🦒
butterfly|kupu-kupu|🦋
ant|semut|🐜
mouse|tikus|🐭
turtle|kura-kura|🐢`,
 s:`I have a cat.|Aku punya seekor kucing.|🐱
The dog is big.|Anjing itu besar.|🐶
A bird can fly.|Burung bisa terbang.|🐦
A fish can swim.|Ikan bisa berenang.|🐟
I like rabbits.|Aku suka kelinci.|🐰
The monkey eats a banana.|Monyet makan pisang.|🐵`},

{k:'fruits',n:'Fruits',id:'Buah',ic:'🍎',col:'#ff8a1c',
 w:`apple|apel|🍎
banana|pisang|🍌
orange|jeruk|🍊
grapes|anggur|🍇|p
mango|mangga|🥭
watermelon|semangka|🍉
pineapple|nanas|🍍
strawberry|stroberi|🍓
coconut|kelapa|🥥
pear|pir|🍐
lemon|lemon|🍋
cherry|ceri|🍒`,
 s:`I like apples.|Aku suka apel.|🍎
The mango is sweet.|Mangganya manis.|🥭
I eat a banana.|Aku makan pisang.|🍌
The lemon is sour.|Lemonnya asam.|🍋
I want a watermelon.|Aku mau semangka.|🍉`},

{k:'food',n:'Food & Drinks',id:'Makanan & Minuman',ic:'🍚',col:'#c9771e',
 w:`rice|nasi|🍚|m
bread|roti|🍞|m
egg|telur|🥚
milk|susu|🥛|m
water|air|💧|m
cake|kue|🍰
ice cream|es krim|🍦|m
noodles|mi|🍜|p
candy|permen|🍬
cookie|biskuit|🍪
juice|jus|🧃|m
tea|teh|🍵|m
soup|sup|🍲|m
carrot|wortel|🥕
corn|jagung|🌽|m
tomato|tomat|🍅`,
 s:`I drink milk.|Aku minum susu.|🥛
I eat rice.|Aku makan nasi.|🍚
I like ice cream.|Aku suka es krim.|🍦
The soup is hot.|Supnya panas.|🍲
Mother makes a cake.|Ibu membuat kue.|🍰`},

{k:'body',n:'My Body',id:'Anggota Tubuh',ic:'👃',col:'#e0569b',frame:'This is my ___.',
 w:`eye|mata|👁️
ear|telinga|👂
nose|hidung|👃
mouth|mulut|👄
hand|tangan|✋
foot|telapak kaki|🦶
leg|kaki|🦵
arm|lengan|💪
tooth|gigi|🦷
tongue|lidah|👅
finger|jari|☝️
face|wajah|🙂`,
 s:`I have two hands.|Aku punya dua tangan.|✋✋
I see with my eyes.|Aku melihat dengan mataku.|👀
I hear with my ears.|Aku mendengar dengan telingaku.|👂
I smell with my nose.|Aku mencium dengan hidungku.|👃
Wash your hands.|Cuci tanganmu.|🧼
Brush your teeth.|Sikat gigimu.|🪥`},

{k:'family',n:'My Family',id:'Keluarga',ic:'👨‍👩‍👧',col:'#8e44c9',frame:'This is my ___.',
 w:`mother|ibu|👩
father|ayah|👨
baby|bayi|👶
grandmother|nenek|👵
grandfather|kakek|👴
sister|saudara perempuan|👧
brother|saudara laki-laki|👦
family|keluarga|👨‍👩‍👧‍👦
friend|teman|🧑‍🤝‍🧑`,
 s:`This is my mother.|Ini ibuku.|👩
I love my father.|Aku sayang ayahku.|👨
My sister is happy.|Kakak perempuanku senang.|👧
My grandmother is kind.|Nenekku baik hati.|👵
The baby is sleeping.|Bayinya sedang tidur.|👶`},

{k:'school',n:'At School',id:'Di Sekolah',ic:'🎒',col:'#2b7de9',
 w:`book|buku|📕
pencil|pensil|✏️
pen|pulpen|🖊️
bag|tas|🎒
ruler|penggaris|📏
scissors|gunting|✂️|p
crayon|krayon|🖍️
paper|kertas|📄|m
clock|jam dinding|🕐
computer|komputer|💻
teacher|guru|🧑‍🏫
student|murid|🧑‍🎓
school|sekolah|🏫`,
 s:`This is my book.|Ini bukuku.|📕
I have a pencil.|Aku punya pensil.|✏️
My bag is red.|Tasku berwarna merah.|🎒
Open your book.|Buka bukumu.|📖
The teacher is kind.|Gurunya baik hati.|🧑‍🏫`},

{k:'clothes',n:'Clothes',id:'Pakaian',ic:'👕',col:'#17a2b8',
 w:`shirt|kaus|👕
dress|gaun|👗
hat|topi|👒
shoes|sepatu|👟|p
socks|kaus kaki|🧦|p
pants|celana|👖|p
jacket|jaket|🧥
glasses|kacamata|👓|p
scarf|syal|🧣
gloves|sarung tangan|🧤|p
cap|topi pet|🧢`,
 s:`I wear a hat.|Aku memakai topi.|👒
My shoes are new.|Sepatuku baru.|👟
I wear a red shirt.|Aku memakai kaus merah.|👕
Put on your socks.|Pakai kaus kakimu.|🧦
The dress is pink.|Gaunnya berwarna merah muda.|👗`},

{k:'home',n:'My House',id:'Rumahku',ic:'🏠',col:'#c0392b',
 w:`house|rumah|🏠
door|pintu|🚪
window|jendela|🪟
bed|tempat tidur|🛏️
chair|kursi|🪑
lamp|lampu|💡
TV|televisi|📺
sofa|sofa|🛋️
bathtub|bak mandi|🛁
toilet|toilet|🚽
key|kunci|🔑
mirror|cermin|🪞`,
 s:`This is my house.|Ini rumahku.|🏠
Close the door.|Tutup pintunya.|🚪
Open the window.|Buka jendelanya.|🪟
I sleep on my bed.|Aku tidur di tempat tidurku.|🛏️
I watch TV.|Aku menonton televisi.|📺`},

{k:'toys',n:'Toys',id:'Mainan',ic:'🧸',col:'#ff8fc4',
 w:`ball|bola|⚽
kite|layang-layang|🪁
teddy bear|boneka beruang|🧸
robot|robot|🤖
balloon|balon|🎈
puzzle|puzzle|🧩
yo-yo|yoyo|🪀
drum|drum|🥁
doll|boneka|🪆
car|mobil|🚗`,
 s:`I play with a ball.|Aku bermain bola.|⚽
I have a teddy bear.|Aku punya boneka beruang.|🧸
The kite is high.|Layang-layangnya tinggi.|🪁
My robot is cool.|Robotku keren.|🤖
The balloon is red.|Balonnya berwarna merah.|🎈`},

{k:'transport',n:'Transportation',id:'Kendaraan',ic:'🚌',col:'#e67e22',
 w:`bus|bus|🚌
bike|sepeda|🚲
train|kereta|🚆
plane|pesawat|✈️
boat|perahu|⛵
ship|kapal|🚢
motorbike|sepeda motor|🏍️
taxi|taksi|🚕
truck|truk|🚚
helicopter|helikopter|🚁
ambulance|ambulans|🚑`,
 s:`I ride a bike.|Aku naik sepeda.|🚲
The car is fast.|Mobilnya cepat.|🚗
I go to school by bus.|Aku pergi ke sekolah naik bus.|🚌
The plane is in the sky.|Pesawatnya ada di langit.|✈️
The boat is on the sea.|Perahunya ada di laut.|⛵`},

{k:'nature',n:'Nature & Weather',id:'Alam & Cuaca',ic:'🌈',col:'#1fa95b',frame:'Look at the ___.',
 w:`sun|matahari|☀️
moon|bulan|🌙
star|bintang|⭐
cloud|awan|☁️
rain|hujan|🌧️
rainbow|pelangi|🌈
tree|pohon|🌳
flower|bunga|🌸
sea|laut|🌊
mountain|gunung|⛰️
snow|salju|❄️
river|sungai|🏞️`,
 s:`The sun is hot.|Mataharinya panas.|☀️
It is raining.|Sedang hujan.|🌧️
I see a rainbow.|Aku melihat pelangi.|🌈
The flower is pretty.|Bunganya cantik.|🌸
The tree is tall.|Pohonnya tinggi.|🌳
Look at the stars.|Lihatlah bintang-bintang.|⭐`},

{k:'feelings',n:'Feelings',id:'Perasaan',ic:'😀',col:'#ffb400',frame:'I am ___.',
 w:`happy|senang|😀
sad|sedih|😢
angry|marah|😠
sleepy|mengantuk|😴
scared|takut|😨
surprised|terkejut|😮
sick|sakit|🤒
tired|lelah|😩
hungry|lapar|🤤`,
 s:`I am happy.|Aku senang.|😀
She is sad.|Dia sedih.|😢
He is angry.|Dia marah.|😠
I am sleepy.|Aku mengantuk.|😴
We are tired.|Kami lelah.|😩`},

{k:'actions',n:'Actions',id:'Kata Kerja',ic:'🏃',col:'#2b7de9',frame:'I can ___.',
 w:`run|berlari|🏃
swim|berenang|🏊
read|membaca|📖
write|menulis|✍️
sing|bernyanyi|🎤
dance|menari|💃
sleep|tidur|🛌
cook|memasak|🧑‍🍳
draw|menggambar|🎨
walk|berjalan|🚶
eat|makan|🍽️
drink|minum|🥤
climb|memanjat|🧗
cry|menangis|😭`,
 s:`I can swim.|Aku bisa berenang.|🏊
I like to sing.|Aku suka bernyanyi.|🎤
I read a book.|Aku membaca buku.|📖
She can run fast.|Dia bisa berlari cepat.|🏃
I draw a cat.|Aku menggambar kucing.|🎨`},

{k:'shapes',n:'Shapes',id:'Bentuk',ic:'🔺',col:'#8e44c9',frame:'It is a ___.',
 w:`circle|lingkaran|s:circle
square|persegi|s:square
triangle|segitiga|s:triangle
rectangle|persegi panjang|s:rectangle
star|bintang|s:star
heart|hati|s:heart
oval|oval|s:oval
diamond|belah ketupat|s:diamond`,
 s:`The ball is a circle.|Bolanya berbentuk lingkaran.|⚽
I draw a star.|Aku menggambar bintang.|⭐
I see a heart.|Aku melihat bentuk hati.|❤️
The pizza is a triangle.|Pizzanya berbentuk segitiga.|🍕`},

{k:'greetings',n:'Greetings',id:'Salam & Sapaan',ic:'👋',col:'#17a2b8',noframe:1,
 w:`hello|halo|🙋
goodbye|selamat tinggal|👋
good morning|selamat pagi|🌅
good afternoon|selamat siang|🌇
good night|selamat malam|🌃
thank you|terima kasih|🙏
sorry|maaf|😔
please|tolong|🥺
yes|ya|👍
no|tidak|👎`,
 s:`Good morning, teacher.|Selamat pagi, Bu/Pak Guru.|🌅
How are you?|Apa kabar?|🙋
I am fine, thank you.|Aku baik, terima kasih.|😊
What is your name?|Siapa namamu?|🙂
See you tomorrow.|Sampai jumpa besok.|👋
Nice to meet you.|Senang bertemu denganmu.|🤝`},

{k:'days',n:'Days',id:'Nama Hari',ic:'📅',col:'#ff5a5f',frame:'Today is ___.',
 w:`Monday|Senin|t:Senin
Tuesday|Selasa|t:Selasa
Wednesday|Rabu|t:Rabu
Thursday|Kamis|t:Kamis
Friday|Jumat|t:Jumat
Saturday|Sabtu|t:Sabtu
Sunday|Minggu|t:Minggu`,
 s:`Today is Monday.|Hari ini hari Senin.|📅
I go to school on Monday.|Aku pergi ke sekolah hari Senin.|🏫
Tomorrow is Friday.|Besok hari Jumat.|📅
I play on Saturday.|Aku bermain hari Sabtu.|⚽`},

{k:'opposites',n:'Opposites',id:'Lawan Kata',ic:'↔️',col:'#e67e22',
 w:`big|besar|🐘|o:small
small|kecil|🐭|o:big
hot|panas|🔥|o:cold
cold|dingin|🧊|o:hot
fast|cepat|🐆|o:slow
slow|lambat|🐢|o:fast
tall|tinggi|🦒|o:short
short|pendek|🐧|o:tall
up|atas|⬆️|o:down
down|bawah|⬇️|o:up
day|siang|🌞|o:night
night|malam|🌃|o:day`,
 s:`The elephant is big.|Gajah itu besar.|🐘
The mouse is small.|Tikus itu kecil.|🐭
The ice is cold.|Esnya dingin.|🧊
The fire is hot.|Apinya panas.|🔥
The turtle is slow.|Kura-kura itu lambat.|🐢
The giraffe is tall.|Jerapah itu tinggi.|🦒`}
];
