# Lentera Cilik (hafalan doa dan hadis)

https://alifmungil-lab.github.io/bintang-belajar/doa/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 24 doa harian dan 16 hadis pendek. Setiap hafalan: Baca, Susun, Arti, Sambung, Setor. Yang sudah disetor diulang setelah 1, 3, 7, 14, dan 30 hari.
- 3 permainan (Tangkap Kunang-Kunang, Baca Apa Ya?, Kartu Pasangan), misi harian, 40 stiker, 8 lentera, halaman orang tua.
- Tidak ada suara mesin. Keluarga merekam contoh bacaan sendiri; rekaman hanya disimpan di perangkat (IndexedDB `lentera-suara`).
- Bacaan sholat, wudhu, dan doa setelah sholat ada di aplikasi sholat, bukan di sini.
- `data.js` (teks), `gambar.js` (SVG), `suara.js` (rebana, denting, perekam), `lentera.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.
- Setelah mengubah teks, jalankan `python3 alat/cek_teks.py` untuk mencocokkannya dengan sumber (hadis: fawazahmed0/hadith-api, Al-Qur'an: fawazahmed0/quran-api).
- Huruf: Scheherazade New dan Andika (SIL), Grandstander; semuanya berlisensi SIL Open Font License 1.1.
