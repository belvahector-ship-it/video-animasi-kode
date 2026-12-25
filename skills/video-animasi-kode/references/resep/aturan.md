# Memilih dan memadukan resep

Dipakai saat menyusun papan adegan, di jalur mana pun. Jalankan perintah dari folder ini.

## Urutan kerja

1. Tulis dulu **makna** tiap adegan dalam satu kalimat, misalnya "tiga sumber data dilebur". Jangan mulai dari efek.
2. Saring: `node resep.mjs cari fungsi=proses nada=P energi=1-3`. Tambahkan `tanpa=G,B` untuk membuang yang butuh latar gelap atau bunyi, atau kata bebas seperti `siklus`.
3. Pilih satu resep utama per adegan. Sambungan antaradegan boleh memakai resep kedua. Kalau adegannya cukup dengan gambar diam dan judul, jangan dipaksa memakai resep.
4. Periksa urutannya: `node resep.mjs cek latar=gelap blur-slide list-reveal shot-transitions:B ...`. Perbaiki semua yang ada di bawah UBAH.
5. Buka kartu asli **hanya untuk resep yang terpilih**, beserta kode contohnya: `node resep.mjs lihat NAMA` menunjukkan letaknya di skill `video-shotcraft`. Kartunya berbahasa Mandarin; bagian 参数表 berisi angka dan 已知坑 berisi jebakan.
6. Tulis nama resep dan gayanya (A, B, C) di papan adegan.

Kalau `video-shotcraft` tidak terpasang, indeks ini tetap berguna untuk memilih; geraknya ditulis sendiri dari kolom makna. Katakan itu kepada pengguna.

## Jenis video

| Jenis | nada | Energi | Catatan |
|---|---|---|---|
| Presentasi, sidang, kuliah | P | kebanyakan 1-3, satu puncak 4 | gerak mengikuti narasi; hasil lemah atau nol tidak dirayakan |
| Penjelasan santai | P, lalu H secukupnya | 2-4 | satu atau dua kejutan cukup |
| Produk atau karya | O | naik bertahap, puncak menjelang akhir | gambar sumber harus tajam |
| Hiburan, klip pendek | H | 3-5 dengan jeda | hanya bila pengguna memintanya; hampir semua butuh bunyi |

Nada bukan larangan. Resep H boleh masuk presentasi kalau pengguna mau.

## Aturan paduan

- Satu gerak utama cukup sekali per video. Judul sederhana, kartu babak, dan sambungan dasar boleh berulang.
- Selingi: sesudah satu atau dua adegan ramai, beri satu yang tenang.
- Adegan berenergi 5 paling banyak tiga, dan tidak dipakai di pembuka video formal.
- Satu sambungan memakai satu cara. Pilih satu sambungan dasar untuk seluruh video, dan simpan yang istimewa untuk pergantian babak.
- Satu adegan hanya punya satu yang menggerakkan kamera, satu sumber getar, dan satu yang mempermainkan waktu.
- Setelah isi penting muncul, beri waktu diam untuk membaca.
- Kolom hindari kadang hanya menyangkut satu gaya di kartu itu. Kalau ragu, baca kartunya.

## Menerapkan ke dua jalur

- **Presentasi (Remotion):** kode contoh bisa diadaptasi. Ganti warna, huruf, dan isi contoh; ikat waktunya ke kata narasi, bukan ke bingkai asli.
- **Klip (three.js dan kanvas):** kodenya tidak bisa langsung dipakai. Ambil gagasan, urutan, dan angkanya, lalu tulis ulang sebagai fungsi dari `t`.
- Angka di kartu kebanyakan disetel pada gambar contoh, jadi anggap titik awal dan lihat hasilnya pada kecepatan normal.
- Kebanyakan kartu dirancang mendatar. Untuk video tegak, susun ulang letaknya.
- Bunyi bawaan `video-shotcraft` punya lisensi sendiri dan sebagian tidak terlacak asalnya. Cek `assets/audio/ATTRIBUTION.md` di sana sebelum memakainya, dan jangan ikut dibagikan bersama skill ini.

## Menambah resep

Tambahkan satu baris di [indeks.md](indeks.md) pada kategori yang sesuai. Resep buatan sendiri masuk setelah terbukti di sebuah video; tulis letak kodenya di kolom makna.
