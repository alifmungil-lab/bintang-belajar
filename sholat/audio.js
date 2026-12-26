// Rekaman qari yang ikut di aplikasi: {id bacaan: {oleh, p:[berkas per potongan]}}.
// SSSAAA.mp3 = satu ayat. od-<bacaan>-<potongan>.mp3 = potongan doa dari OpenDua; null = belum ada rekaman yang lafalnya sama.
const HUD='Syekh Ali Al-Hudhaify (riwayat Hafs), King Fahd Glorious Qur’an Printing Complex, lewat dataset Hugging Face fawazahmed0/quran-audio.';
const ayat=(s,n)=>({oleh:HUD,p:Array.from({length:n},(_,i)=>s+String(i+1).padStart(3,'0')+'.mp3')});
const QARI={fatihah:ayat('001',7),kautsar:ayat('108',3),ikhlas:ayat('112',4),nas:ayat('114',6)};
const OD='Recitation by Muhammad Jumah for OpenDua (opendua.org), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Rekamannya dipotong per bagian untuk aplikasi ini. OpenDua tidak terlibat dalam pembuatan aplikasi ini.';
const OPENDUA={
 antassalam:['od-antassalam-0.mp3', 'od-antassalam-1.mp3', 'od-antassalam-2.mp3'],
 duduk:['od-duduk-0.mp3', null, 'od-duduk-2.mp3', null, 'od-duduk-4.mp3', null, 'od-duduk-6.mp3', null],
 habiswudhu:['od-habiswudhu-0.mp3', 'od-habiswudhu-1.mp3', 'od-habiswudhu-2.mp3', 'od-habiswudhu-3.mp3', 'od-habiswudhu-4.mp3', null],
 iftitah:['od-iftitah-0.mp3', 'od-iftitah-1.mp3', 'od-iftitah-2.mp3', null, null, null, null, 'od-iftitah-7.mp3', 'od-iftitah-8.mp3', 'od-iftitah-9.mp3'],
 iktidal:['od-iktidal-0.mp3', null, null, 'od-iktidal-3.mp3'],
 istighfar:['od-istighfar-0.mp3'],
 lindung:[null, null, 'od-lindung-2.mp3', 'od-lindung-3.mp3'],
 rukuk:['od-rukuk-0.mp3', 'od-rukuk-1.mp3'],
 sapujagat:['od-sapujagat-0.mp3', 'od-sapujagat-1.mp3', 'od-sapujagat-2.mp3'],
 shalawat:['od-shalawat-0.mp3', 'od-shalawat-1.mp3', 'od-shalawat-2.mp3', 'od-shalawat-3.mp3', 'od-shalawat-4.mp3', 'od-shalawat-5.mp3', 'od-shalawat-6.mp3', 'od-shalawat-7.mp3', null],
 sujud:['od-sujud-0.mp3', 'od-rukuk-1.mp3'],
 tahlil:['od-tahlil-0.mp3', 'od-tahlil-1.mp3', 'od-tahlil-2.mp3', 'od-tahlil-3.mp3'],
 tahmid:['od-tahmid-0.mp3'],
 takbir:['od-takbir-0.mp3'],
 tasbih:['od-tasbih-0.mp3'],
 tasyahud:[null, null, 'od-tasyahud-2.mp3', 'od-tasyahud-3.mp3', 'od-tasyahud-4.mp3', null, 'od-tasyahud-6.mp3', null],
 takbirz:['od-takbir-0.mp3'],
};
for(const [id,p] of Object.entries(OPENDUA))QARI[id]={oleh:OD,p};
