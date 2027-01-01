# Bintang Belajar

Aplikasi kuis belajar akhir pekan untuk anak SD kelas 3 semester 2 (Kurikulum Merdeka), dibuka di iPad lewat Safari.

- Buka https://alifmungil-lab.github.io/bintang-belajar/ di Safari, lalu Bagikan → *Tambah ke Layar Utama*.
- Bintang dan stiker tersimpan di perangkat (localStorage). Selalu buka dari ikon di layar utama.
- Soal ada di `soal.json`, dibuat dari bank soal lembar latihan mingguan.

## English Fun (aplikasi kedua)

Permainan belajar Bahasa Inggris pemula untuk kelas 1–3 di folder `inggris/`:
https://alifmungil-lab.github.io/bintang-belajar/inggris/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Kosakata dan kalimat ada di `inggris/data.js` (19 tema). Tambah kata cukup dengan menambah baris `english|indonesia|emoji`.
- 18 jenis soal: pilih gambar, pilih kata, dengar & pilih, benar/salah, huruf hilang, terjemahan, lengkapi kalimat, hitung, mana yang berbeda, susun huruf, eja dari suara, susun kalimat, memori, hubungkan garis, kelompokkan, pecahkan balon, cari kata, urutkan.
- Suara memakai text-to-speech bawaan iPad (tanpa internet).

## Lab Seru (aplikasi ketiga, sains)

Laboratorium sains interaktif di folder `sains/`:
https://alifmungil-lab.github.io/bintang-belajar/sains/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 10 eksperimen: terapung/tenggelam, pelontar bola, roket air, gunung meletus, sirkuit listrik, magnet, gelas musik, lomba luncur (gaya gesek), kebun kecambah, siklus air.
- Tiap eksperimen: Tebak → Coba (lab dengan 3 misi) → Kenapa? (bisa dibacakan) → Kuis 3 soal → Di Rumah (percobaan sungguhan dengan bahan sederhana).
- Bintang → stiker, lencana per eksperimen, Jurnal Ilmuwan otomatis, halaman orang tua. Musik latar: 5 lagu ciptaan sendiri yang dibuat langsung oleh aplikasi.

## Jelajah Jakarta (transportasi, wisata, dan siaga gempa)

Permainan PLBJ Bab 7 sampai 12 di folder `jakarta/`:
https://alifmungil-lab.github.io/bintang-belajar/jakarta/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 12 tempat wisata dengan 6 kendaraan umum. Alur tiap tempat: naik kendaraan (cara naik, etika, turun di perhentian yang benar), permainan khas tempat itu, lalu Kuis Pemandu.
- Siaga Gempa: 6 simulasi (rumah, sekolah, mal, kereta, jalan, pantai) dan Tas Siaga.
- Kuis Pintar per bab, misi harian, 36 stiker, gelar, dan halaman orang tua.
- `data.js` (rute, fakta, kejadian, simulasi, soal), `gambar1.js` dan `gambar2.js` (semua gambar SVG), `musik.js` (7 lagu ciptaan sendiri), `jakarta.js` (layar dan permainan). Naikkan versi cache di `sw.js` setiap ada perubahan.
- Tarif sengaja tidak ditulis karena berubah mulai 1 Januari 2027.

## Petualangan Perkalian (aplikasi keempat)

Game perkalian di folder `kali/`:
https://alifmungil-lab.github.io/bintang-belajar/kali/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 7 pulau, 35 monster. Rute Tabel (perkalian 2 sampai 10) dan Rute Bersusun (puluhan, menguraikan, tanpa menyimpan, menyimpan, ratusan) terbuka sejak awal.
- Jawaban salah memunculkan bantuan bertahap. Fakta yang sering salah lebih sering muncul lagi.
- Misi harian, 48 stiker, teman monster, medali, Kilat 60 Detik, Latihan Jagoan, Buku Mantra, dan halaman orang tua.
- `gambar.js` (monster, pahlawan, pulau), `soal.js` (pembuat soal), `data.js` (pulau, stiker, misi), `musik.js` (6 lagu ciptaan sendiri), `game.js` (layar dan permainan). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Warung Cilik (aplikasi ketujuh)

Permainan berjualan untuk belajar menghitung uang rupiah di folder `warung/`:
https://alifmungil-lab.github.io/bintang-belajar/warung/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 6 toko × 5 hari berjualan. Alur tiap pelanggan: ambil pesanan → isi nota (kali dan jumlah) → hitung uang pembeli → beri kembalian dari laci.
- Tingkat kesulitan naik dari ribuan (sampai Rp10.000) ke lima ratusan, uang kurang, potongan harga, dan uang receh tambahan (sampai Rp100.000).
- Jawaban salah memunculkan bantuan dua tahap, misalnya garis bilangan untuk menghitung kembalian dengan cara maju.
- Kasir Kilat, Pecah Celengan, Buku Kasir, misi harian, 48 stiker, 24 pelanggan, 24 hiasan warung, dan halaman orang tua.
- `gambar.js` (barang, uang mainan, orang, warung), `data.js` (harga, toko, pelanggan, misi), `soal.js` (pembuat pesanan dan bantuan), `musik.js` (8 lagu ciptaan sendiri), `toko.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Studio Musik Cilik

Studio musik dan tari di folder `musik/`, terkait PJOK Bab 5 Aktivitas Gerak Berirama:
https://alifmungil-lab.github.io/bintang-belajar/musik/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Panggung Irama: 6 panggung, 12 lagu ciptaan sendiri, masing-masing 3 tingkat (2, 3, atau 4 pad).
- Lantai Tari: 8 tarian untuk diikuti sambil berdiri, Susun Tarian (10 langkah × 10 ayunan lengan), dan Tebak Gerak.
- Bengkel Lagu (kotak nada pentatonik, drum, iringan, pentas), Piano Angka (8 lagu domain publik), dan Telinga Tajam (4 tingkat).
- Misi harian, 48 stiker, kostum, dan halaman orang tua dengan penyetel ketukan untuk speaker Bluetooth.
- `musik.js` (mesin suara dan lagu), `gambar.js` (hewan, alat musik, panggung, gerak), `data.js` (pola pukulan, tarian, not angka, stiker, misi), `irama.js`, `tari.js`, `bengkel.js`, `latih.js` (piano dan telinga), `studio.js` (layar lain). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Ramadanku (bulan puasa)

Teman belajar puasa untuk anak di folder `ramadan/`:
https://alifmungil-lab.github.io/bintang-belajar/ramadan/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Agenda harian berupa 10 lentera (sahur, sholat, mengaji, misi kebaikan, doa berbuka, tarawih) dengan hitung mundur ke imsak dan berbuka.
- Target puasa bertahap (Dzuhur, Ashar, Maghrib), 30 stiker, jadwal imsakiyah Jakarta, tips, 4 doa, 4 permainan, hiasan kampung, dan piagam Idulfitri.
- Sebelum Ramadan aplikasi menampilkan hitung mundur dan persiapan. Halaman orang tua punya contoh hari puasa, pengaturan tanggal, panduan kesehatan, dan daftar sumber.
- `data.js` (jadwal per tanggal 8 Februari sampai 10 Maret 2027, tips, doa, soal, sumber), `gambar.js` (lentera, stiker, kampung), `musik.js` (5 lagu ciptaan sendiri), `ramadan.js` (layar). Untuk tahun berikutnya ganti jadwal di `data.js` dan tanggal di `ramadan.js`. Naikkan versi cache di `sw.js` setiap ada perubahan.

## Dapur Cilik (memasak)

Permainan memasak untuk belajar pecahan, berat, desimal, dan teks resep di folder `dapur/`:
https://alifmungil-lab.github.io/bintang-belajar/dapur/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 6 bab × 5 resep. Alur: baca resep → ambil bahan → timbang, tuang, potong, aduk → hias → sajikan untuk tamu hewan.
- Materi: pecahan, gram dan kilogram, liter dengan desimal, menambah porsi, membagi rata, kalimat perintah, dan urutan langkah. Bantuan dua tahap tanpa hukuman.
- Blender Ajaib (12 jus rahasia), Tangkap Takaran, Buku Koki, misi harian, 48 stiker, 16 tamu, foto masakan, hiasan dapur, dan halaman orang tua.
- `data.js` (resep, tamu, stiker, misi), `gambar.js` (semua gambar SVG), `musik.js` (9 lagu ciptaan sendiri), `dapur.js` (layar dan permainan). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Pabrik Cerita (aplikasi kelima)

Alat menulis cerita bergambar untuk Bahasa Indonesia di folder `cerita/`:
https://alifmungil-lab.github.io/bintang-belajar/cerita/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Alur: rakit tokoh, teman, tempat, dan masalah → tulis (Dibantu atau Tulis sendiri) → Mesin Pemeriksa → sampul → buku di rak, bisa dibacakan dan dicetak A4.
- 14 tokoh dengan 6 ekspresi, 12 tempat, 12 masalah. Sebagian terbuka setelah mencetak buku.
- Misi harian, 48 stiker yang bisa ditempel di gambar, 12 lencana, Bengkel Kalimat, dan halaman orang tua.
- `gambar.js` (tokoh, tempat, mesin), `isi.js` (masalah, kalimat bantuan, bank kata, aturan ejaan, soal Bengkel), `musik.js` (5 lagu ciptaan sendiri), `pabrik.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Keliling Nusantara (aplikasi keenam)

Jelajah budaya Indonesia di folder `nusantara/`:
https://alifmungil-lab.github.io/bintang-belajar/nusantara/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 20 provinsi di 7 wilayah. Tiap provinsi punya rumah adat, makanan, tarian, dan hewan khas: total 80 stiker.
- Empat permainan (susun rumah, dapur, ikuti gerakan, potret hewan), lalu Kuis Paspor untuk mendapat cap.
- Kartu Kembar, Tebak Asal, misi harian, 12 pusaka dunia UNESCO, paspor bergelar, dan halaman orang tua.
- `data.js` (isi dan pertanyaan), `gambar1.js` dan `gambar2.js` (semua gambar SVG), `peta.js` (bentuk pulau dari Natural Earth), `musik.js` (7 lagu ciptaan sendiri), `jelajah.js` (layar dan permainan). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Robot Penjelajah (aplikasi kedelapan)

Permainan logika dan pengenalan coding di folder `robot/`:
https://alifmungil-lab.github.io/bintang-belajar/robot/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 6 planet × 6 labirin: urutan perintah, lompat, Ulangi, Jurus (fungsi), Jika, dan sensor. Perintah diketuk atau diseret, lalu robot menjalankannya sekaligus atau selangkah demi selangkah.
- Bintang: sampai bendera, semua kristal terkumpul, dan program hemat. Bantuan tiga tahap tanpa hukuman.
- Labirin Hari Ini, Cari Kutu (memperbaiki program), Tebak Langkah, Buat Labirin, misi harian, 48 stiker robot, hiasan robot, dan halaman orang tua.
- `mesin.js` (penjalan program dan pencari jalan), `data.js` (labirin, stiker, misi), `gambar.js` (semua gambar SVG), `musik.js` (7 lagu ciptaan sendiri), `main.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.

## Ayo Sholat (hafalan bacaan sholat, wudhu, dan doa)

Aplikasi belajar sholat di folder `sholat/`:
https://alifmungil-lab.github.io/bintang-belajar/sholat/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Panduan wudhu (11 langkah), sholat lima waktu lengkap per rakaat (iftitah "Allahu akbar kabira", Subuh tanpa qunut), dan dzikir serta doa setelah sholat dengan doa untuk kedua orang tua.
- 26 bacaan dihafal bertahap: dengar dan tirukan, susun, isi yang hilang, baca tanpa melihat, lalu setor ke Ayah atau Ibu. Bacaan yang hafal dijadwalkan ulang setelah 1, 3, 7, 14, dan 30 hari.
- Ayah atau Ibu bisa merekam suaranya sendiri per potongan. Rekaman hanya tersimpan di perangkat (IndexedDB), tidak dikirim ke mana pun.
- Suara Al-Fatihah, Al-Kautsar, Al-Ikhlas, dan An-Nas: Syekh Ali Al-Hudhaify, King Fahd Glorious Qur'an Printing Complex (gratis untuk pemakaian umum), dari dataset Hugging Face `fawazahmed0/quran-audio`. Suara doa dan dzikir (`audio/od-*.mp3`): Recitation by Muhammad Jumah for OpenDua (opendua.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), dipotong per bagian; hanya potongan yang lafalnya sama. Niat, salam, dan doa untuk kedua orang tua belum punya rekaman.
- `data.js` (bacaan, sumber, langkah), `gambar.js` (semua gambar SVG), `suara.js` (rekaman dan pemutar), `audio.js` (daftar rekaman qari berlisensi), `sholat.js` (layar). Naikkan versi cache di `sw.js` setiap ada perubahan.
- Teks ayat dari Tanzil (CC BY 3.0) tidak boleh diubah. Huruf Arab: Amiri Quran (SIL OFL).

## Halaman kumpulan aplikasi islami

Halaman untuk dibagikan ke keluarga lain, di folder `islami/`:
https://alifmungil-lab.github.io/bintang-belajar/islami/

- Berisi 9 aplikasi (sholat, doa, juzamma, mengaji, asmaul, nabi, sejarah, adab, ramadan), cara memasang di iPhone, iPad, dan Android, cara memakai, dan bantuan kalau ada kendala.
- Tautan langsung ke satu aplikasi: tambahkan `#folder`, misalnya `islami/#sholat`.
- `data.js` (isi), `halaman.js` (tampilan dan tombol bagikan), `gambar/` (tangkapan layar). Kalau isi sebuah aplikasi berubah, perbarui barisnya di `data.js`.
- Jangan menaut ke Bintang Belajar atau halaman orang tuanya dari sini.

## Halaman kumpulan game

Satu halaman untuk membuka semua game, di folder `game/`:
https://alifmungil-lab.github.io/bintang-belajar/game/

- Berisi 18 game selain aplikasi islami. Ketuk ikon untuk langsung bermain. Halamannya bisa dipasang sebagai satu ikon untuk semua game (cakupan `manifest.json` adalah seluruh situs).
- Tambah game: satu baris di `data.js`, tangkapan layar 800×600 di `gambar/<folder>.webp`, ubah angka 18 di `index.html`, lalu naikkan versi cache di `sw.js`.
- Huruf diambil dari `islami/huruf/`. Jangan menaut ke Bintang Belajar, halaman orang tuanya, atau English Fun dari sini.
