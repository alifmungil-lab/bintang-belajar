# Sanggar Seni Cilik (menggambar, mencampur warna, pola, dan patung)

Permainan Seni Rupa di folder `seni/`:
https://alifmungil-lab.github.io/bintang-belajar/seni/ (tambahkan ke Layar Utama sebagai ikon terpisah).

- Warna kampung hilang. Setiap tantangan yang selesai mengembalikan warnanya. 5 ruang, 56 tantangan, tanpa batas waktu.
- Lab Warna (12): mencampur tetes cat merah, kuning, biru, putih, hitam sampai sama dengan warna yang dicari. Campur Bebas: 24 warna rahasia, yang lalu bisa dipakai di kanvas.
- Rumah Cetak (12): melengkapi pola, mengukir cap (hasil cetak terbalik), simetri. Kain Buatanku: merancang cap dan kain sendiri.
- Menara Pandang (10): kesan ruang, yaitu jauh dan dekat, ukuran, dan benda yang saling menutupi. Diorama Bebas.
- Bengkel Kubus (12): meniru patung 3D yang bisa diputar, membangun dari tampak depan, kanan, dan atas, menghitung kubus. Patung Bebas.
- Studio Gambar (10): pelajaran menggambar langkah demi langkah. Kanvas Bebas: spidol, kuas, krayon, cat air, semprot, ember, cap, mode cermin dan kipas.
- Museumku: karya digantung, diberi judul dan bingkai, diceritakan (apresiasi), dan disimpan sebagai gambar. Misi harian, Ide Hari Ini, 24 tamu, halaman orang tua.
- Karya disimpan di IndexedDB `bintang-seni`; kemajuan di localStorage `bintang-seni-v1`. Tidak ada yang dikirim keluar perangkat.
- `gambar.js` (semua SVG), `data.js` (tantangan, warna, misi), `inti.js` (penyimpanan dan kerangka), `warna.js`, `cetak.js`, `ruang.js`, `bentuk.js`, `kanvas.js` (satu berkas per ruang), `sanggar.js` (kampung, museum, orang tua), `musik.js` (8 lagu ciptaan sendiri). Naikkan versi cache di `sw.js` setiap ada perubahan.
