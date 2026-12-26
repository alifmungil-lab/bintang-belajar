# Kisah 25 Nabi

Cerita bergambar 25 nabi dengan kuis untuk kelas 3 SD:
https://alifmungil-lab.github.io/bintang-belajar/nabi/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Peta 25 lentera. Tiap kisah: 3 sampai 10 halaman cerita, Tahukah Kamu, lalu kuis (pilihan, benar/salah, urutkan, sikap). Semua kisah terbuka sejak awal.
- Permainan: Nabi Siapa?, Jodohkan, Urutan Nabi, Kuis Campur. Ada misi harian, 25 kartu nabi, 40 stiker, kamus kata, dan halaman orang tua.
- `kisah.js` (cerita, rujukan, soal), `ayat.js` (teks Arab dan terjemahan Kemenag, dari paket npm `quran-json`), `gambar.js` (semua gambar SVG), `data.js`, `musik.js` (7 lagu ciptaan sendiri), `main.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.

Aturan isi:

- Setiap halaman wajib punya rujukan ayat, HR Bukhari, atau HR Muslim. Rincian yang lemah atau diperselisihkan tidak ditulis.
- Jangan menggambar nabi, malaikat, atau manusia. Jangan memberi wujud pada firman Allah.
- Teks Arab jangan diketik ulang. Tanwin memakai U+08F0 sampai U+08F2 agar tampil benar dengan huruf Amiri Quran (lisensi OFL, disertakan).
