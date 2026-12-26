# Taman Juz Amma (hafalan surat pendek)

Aplikasi menghafal juz 30 di folder `juzamma/`:
https://alifmungil-lab.github.io/bintang-belajar/juzamma/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 37 surat dari An-Nas mundur sampai An-Naba', dibagi menjadi bagian 2 sampai 5 ayat. Alur: Tirukan → Hafalkan (kata ditutup bertahap) → Main (7 jenis soal) → Setoran. Surat yang hafal menjadi bunga, lalu "haus" pada jadwal muraja'ah 1, 3, 7, 14, 30 hari.
- Misi harian, kuis taman, 36 tamu, rekam suara sendiri (hanya di memori perangkat), dan halaman orang tua (tandai surat yang sudah hafal, unduh semua suara). Tanpa musik latar.
- Teks Arab, Latin, dan terjemahan: Kementerian Agama RI, lewat paket npm `quran-pack`, dicocokkan dengan mushaf Tanzil. Sembilan salah ketik Latin dibetulkan di `_alat/buat_data.py`.
- Suara: Syekh Ali Al-Hudhaify, riwayat Hafs, terbitan King Fahd Glorious Qur'an Printing Complex (gratis untuk pemakaian umum), diambil dari dataset Hugging Face `fawazahmed0/quran-audio`.
- `data.js` dan `durasi.js` dibuat oleh skrip di `_alat/`. `isi.js` (ringkasan surat), `suara.js` (pemutar dan perekam), `taman.js` (gambar tanaman), `latihan.js` (Tirukan, Hafalkan, Setoran), `main.js` (permainan), `app.js` (layar lain). Naikkan versi cache di `sw.js` setiap ada perubahan; cache suara terpisah.
