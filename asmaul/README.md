# Asmaul Husna (99 Lentera)

Permainan menghafal 99 Asmaul Husna dan artinya untuk anak SD:
https://alifmungil-lab.github.io/bintang-belajar/asmaul/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- 11 taman × 9 nama. Tiap taman: 3 jalur (kenalan 3 nama, lalu kuis) dan ujian Malam Cahaya. Setiap nama yang dikenal menyalakan satu lentera di beranda.
- Buku Kelas 3: Al-Wahhaab dan Al-Kabiir, dua nama yang dibahas di buku PAI dan Budi Pekerti SD Kelas III (Kemendikbud), Bab II.
- Permainan: Pasangkan, Kartu Memori, Dengar dan Pilih, Sambung Nama, Cocokkan Cerita, dan Ulangan Harian (nama yang sering salah lebih cepat muncul lagi).
- Nama "hafal" baru tercatat setelah dijawab benar pada beberapa hari yang berbeda.

## Sumber dan pemeriksaan

- Urutan dan arti mengikuti daftar yang lazim di Indonesia (tabel NU Online, dikutip detikJogja 9 Agustus 2023), dibandingkan dengan daftar Gramedia Literasi dan satu daftar berharakat lain. Kalimat untuk anak dan contoh teladan ditulis sendiri.
- Rekaman suara: QuranHive, *Quran word by word audio* (huggingface.co/datasets/quranhive/quran_word_by_word_audio), lisensi CC BY 4.0. Diubah: dipotong bagian heningnya, disamakan volumenya, dijadikan mono.
- Ada rekaman untuk 69 nama. Setiap rekaman diambil dari ayat yang membicarakan Allah, jadi bunyi akhirnya mengikuti ayat. 30 nama lain tidak punya rekaman dan sengaja tidak dibacakan suara mesin.
- Huruf: Amiri, Lemonada, dan Baloo 2 (SIL Open Font License), disimpan di `huruf/`.

## Berkas

`nama.js` (99 nama), `rekaman.js` (ayat asal rekaman), `suara/` (mp3), `data.js` (taman, stiker, nama yang artinya mirip), `suara.js` (pemutar rekaman, musik, efek), `main.js` (layar dan permainan). Naikkan versi cache di `sw.js` setiap ada perubahan.

Adab: nama Allah tidak dipakai dalam permainan yang memecahkan, menembak, atau membuang.
