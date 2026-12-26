// Rekaman qari yang ikut di aplikasi: {id bacaan: {oleh, p:[berkas per potongan]}}. Satu berkas = satu ayat (SSSAAA.mp3).
const HUD='Syekh Ali Al-Hudhaify (riwayat Hafs), King Fahd Glorious Qur’an Printing Complex, lewat dataset Hugging Face fawazahmed0/quran-audio.';
const ayat=(s,n)=>({oleh:HUD,p:Array.from({length:n},(_,i)=>s+String(i+1).padStart(3,'0')+'.mp3')});
const QARI={fatihah:ayat('001',7),kautsar:ayat('108',3),ikhlas:ayat('112',4),nas:ayat('114',6)};
