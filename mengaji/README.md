# Layang Mengaji

Belajar mengaji untuk anak SD: https://alifmungil-lab.github.io/bintang-belajar/mengaji/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 33 pelajaran dalam 5 tingkat: Kenal Huruf, Huruf Sambung, Harakat, Panjang/Mati/Ganda, Tajwid Dasar (termasuk tanda waqaf). Semua terbuka; anak bisa memilih titik mulai atau dibantu kuis singkat.
- Baca Sendiri, Tangkap Huruf, Tulis Huruf, Cari Hukum, Kartu Huruf, Ulangi yang Sulit, misi harian, 36 layang-layang, halaman orang tua.
- Tidak ada musik latar dan tidak ada suara buatan mesin. Rekaman suara anak tidak dikirim ke mana pun.

## Berkas

`data.js` dibuat oleh `_alat/buat_data.py` (jangan disunting langsung). `isi.js` pelajaran dan penjelasan, `gambar.js` SVG, `inti.js` simpanan dan alat bantu, `suara.js` pemutar, `latihan.js` soal, `app.js` layar. Naikkan `V` di `sw.js` setiap ada perubahan, dan `VS` bila berkas suara lama berubah.

## Sumber

| Bagian | Sumber | Izin |
|---|---|---|
| Teks ayat | Mushaf Standar Indonesia, Kemenag RI, lewat `rioastamal/quran-json` | |
| Suara huruf (84) | Santri Pondok Tahfidz Yanbu'ul Qur'an Menawan Kudus, dataset `Reinjin/Pelafalan_Huruf_Hijaiyah` | AFL 3.0 |
| Suara kata | `quranhive/quran_word_by_word_audio`; hening dipotong, keras suara disamakan | CC BY 4.0 |
| Suara ayat | Syekh Ali Al-Hudhaify, riwayat Hafs, King Fahd Glorious Qur'an Printing Complex, disalin dari folder `juzamma/` | bebas untuk pemakaian umum |
| Pembanding tajwid | `cpfair/quran-tajweed` | CC BY 4.0 |
| Penjelasan | Urutan: metode Iqro. Tajwid: *Dasar-Dasar Ilmu Tajwid* (Marzuki dan Sun Choirol Ummah) lewat detikHikmah. Makhraj: detikHikmah dan tafsiralquran.id | |
| Huruf | Scheherazade New, Lexend, Mali | SIL OFL 1.1 |

## Pemeriksaan

- `_alat/aturan.py` menandai hukum tajwid. Jumlah per ayat dibandingkan dengan quran-tajweed untuk 6.236 ayat: ikhfa, iqlab, idgham bighunnah, dan ikhfa syafawi sama di semua ayat; idgham mimi beda di 1, idgham bilaghunnah 2, qalqalah 2, ghunnah 31 ayat. Izhar dan alif lam qamariyah tidak ada pembandingnya.
- Rekaman huruf dipilih dari santri yang bacaannya paling konsisten dikenali model yang dilatih pada santri lain. Rekaman kata diperiksa dengan pengenal bacaan Al-Qur'an; yang huruf matinya salah dikenali diganti. Belum diperiksa telinga guru mengaji.
