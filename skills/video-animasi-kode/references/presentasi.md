# Slide menjadi video presentasi

Untuk video mendatar 1920x1080 beberapa menit yang mengikuti slide dan narasi. Kerangkanya Remotion, di `kerangka-presentasi/`.

## Urutan kerja

Rancangan dulu, lalu draf ringan, baru suara dan polesan. Tiap STOP mencegah salah arah yang mahal.

1. **Baca semua sumber:** isi slide, catatan pembicara, dan dokumen asal angkanya. Catat warna dan huruf slide untuk `src/tema.ts`.
2. **Tulis naskah dan papan adegan.** Padatkan, jangan membaca slide apa adanya. Suara tiruan berbahasa Indonesia berjalan sekitar 100-130 kata per menit, jadi 850 kata menjadi 8-9 menit. **STOP: minta persetujuan rancangan: tema, alur, papan adegan, dan durasinya.**
3. **Draf ringan seluruh video**, sebelum suara dan kosmetik: buat semua adegan dengan tata letak, warna, dan huruf yang benar tetapi gerak sederhana, lalu `node alat/draf.mjs`. Aturannya di [kosmetik.md](kosmetik.md), bagian "Draf dulu, poles kemudian". **STOP: minta tanggapan alur, isi, dan tata letak.**
4. **Contoh suara:** baca [suara-tiruan.md](suara-tiruan.md). **STOP: pengguna memilih dengan telinganya.** Baru buat semua adegan.
5. **Diagnosis draf, lalu poles tiga adegan** yang mewakili: satu biasa, satu paling rumit, satu berisi hasil atau angka. Ikuti [kosmetik.md](kosmetik.md), lalu render sampai jadi video bersuara. **STOP: minta tanggapan gaya, tempo, dan bunyi.**
6. Poles sisanya, render, gabungkan, tinjau, kirim. Kalau pengguna berkata "lanjutkan sampai selesai", tidak ada STOP lagi di langkah ini.

## Papan adegan

Tiap baris: id, slide asal, judul, lama, yang terlihat, **satu** gerak utama, bunyi, narasi.

- Satu adegan, satu gagasan, satu gerak utama. Supaya tidak monoton, satu gerak hanya sekali menjadi gerak utama di seluruh video.
- Pilih gerak dari **makna**: data yang disimpan digambar sebagai arsir tersegel lalu terbuka; pilihan yang banyak menyusut menjadi sedikit; kerangka lima kolom disusuri kamera.
- Pilih gerak dan sambungan dari indeks 157 resep: ikuti [resep/aturan.md](resep/aturan.md), saring dengan `resep/resep.mjs cari`, lalu periksa seluruh urutannya dengan `resep.mjs cek` **sebelum** meminta persetujuan papan adegan. Untuk resep terpilih, baca kartu **dan** kode contohnya di skill `video-shotcraft` bila terpasang, lalu ganti warna dan hurufnya dengan milik slide. Catat asal berkas bunyi beserta lisensinya.
- Warna punya satu arti di seluruh video, misalnya emas = penekanan, hijau = naik, merah = turun.
- Teks utama minimal 56 px, teks pendukung minimal 32 px, supaya terbaca di ponsel.
- Adegan di atas 15 detik butuh beberapa tahap; gambar yang sama terlalu lama terasa berhenti.
- Hentakan seluruh layar paling banyak tiga di seluruh video.

**Gambar tidak boleh melebihi bukti:**
- Angka disalin dari sumbernya, lalu dicocokkan lagi setelah adegan jadi. Jangan menghitung ulang atau membulatkan sendiri.
- Skema, contoh hitungan, dan letak hiasan diberi label "ilustrasi" di layar.
- Hasil yang lemah atau nol tidak diberi perayaan (konfeti, dentuman).
- Kalau ada data yang tidak boleh dibuka, tulis aturannya di papan adegan dan patuhi saat mencari data untuk grafik.

## Menyiapkan proyek

Salin `kerangka-presentasi/` ke folder baru, lalu `npm install` (sekitar 400 MB; minta izin dulu). Remotion gratis untuk perorangan dan tim kecil; perusahaan perlu mengecek lisensinya. Skrip mencari FFmpeg dan Chrome sendiri; kalau gagal, isi variabel `FFMPEG` atau `CHROME`.

| Berkas | Isi |
| --- | --- |
| `narasi.json` | urutan adegan: `id`, `judul`, `teks`, `babak`; adegan bisu memakai `lama` (detik) |
| `ucapan.json` | istilah dan nama yang perlu dieja menurut bunyinya |
| `suara.json` | rekaman contoh dan mesin suara |
| `src/tema.ts` | warna dan huruf slide, serta kosmetik per babak (`SUASANA`) |
| `src/kosmetik.tsx` | lapisan kosmetik; aturannya di [kosmetik.md](kosmetik.md) |
| `src/adegan.tsx` | isi adegan, judul babak, sambungan mulus |

Perintah, dijalankan dari folder proyek:

```
node alat/waktu.mjs                  # lama adegan dan detik tiap kata; tanpa rekaman memakai perkiraan
npx tsc --noEmit
node alat/gambar.mjs 2 3:1.5,4       # gambar cek dan satu lembar kontak
node alat/draf.mjs                   # draf ringan seluruh video + lembar kontak, sebelum suara dan kosmetik
node alat/suara.mjs 1,2              # suara tiruan + pemeriksaan kata; tanpa argumen = semua
node alat/render.mjs                 # satu potongan per adegan; bisa dilanjutkan bila terputus
node alat/render.mjs ulang=2         # setelah ralat gambar di adegan 2
node alat/gabung.mjs hasil_v1.mp4 hp # suara, warna, dan salinan 720p
node alat/tinjau.mjs hasil_v1.mp4    # pemeriksaan akhir + lembar kontak
```

Render memakai hampir semua CPU. Sebagai patokan, video 9 menit butuh sekitar 40 menit di PC dengan Core i3-10105F. Draf sekitar 4-5 kali lebih cepat (diukur pada film contoh 21 detik: 27 detik, render penuh 126 detik). Jalankan di latar belakang, dan jangan bersamaan dengan pembuatan suara.

## Membuat adegan

- Ikat gerak ke **kata**, bukan ke detik: `saat('5', 'takaran daun')`. Kalau rekaman diganti, gerak ikut menyesuaikan. `useDetik()` memberi detik rekaman.
- Isi layar sejak detik pertama, minimal judul atau kerangka gambar. Jangan menunggu narasi sampai ke bagiannya.
- Beri jeda sekitar 1 detik setelah angka hasil muncul, tanpa gerak apa pun di dekatnya.
- Dua adegan yang gambarnya menyambung didaftarkan di `SAMBUNG`. Bingkai terakhir dan pertamanya harus sama persis: skala, bayangan, dan sorotan.
- Selesai satu babak, buat lembar kontak dan **lihat sendiri**: teks terpotong, bertumpuk, terlalu kecil, layar kosong, salah ketik.

## Pemeriksaan akhir

`tinjau.mjs` mengukur jumlah bingkai, layar kosong, lonjakan dan kilatan satu bingkai, letak suara tiap adegan, keras suara, dan warna. Sesudahnya:

1. Buka semua `out/tinjau/lembar_*.jpg`.
2. Cocokkan semua angka di layar dengan sumbernya.
3. Untuk tiap lonjakan atau kilatan, buka bingkai di sekitarnya. Yang disengaja (klik, getaran) dicatat, sisanya diperbaiki.

| Gejala | Penyebab yang pernah terjadi | Perbaikan |
| --- | --- | --- |
| Gambar melompat di antara dua adegan | skala atau bayangan berbeda di sambungan | samakan, lalu `ulang=` adegan itu |
| Layar hampir kosong beberapa detik | semua isi menunggu kata tertentu | tampilkan judul atau kerangka dari awal |
| Warna lebih gelap atau bergeser | label warna berkas tidak cocok dengan isinya | gabungkan hanya lewat `gabung.mjs`; jangan menyetel `colorSpace` di Remotion |
| Suara pecah padahal sudah diatur | puncak naik sesudah dikompres AAC | batas puncak -3 dB, sudah di `gabung.mjs` |

## Mengirim hasil

- Pengiriman lewat chat punya batas ukuran (pernah 30 MB). Sediakan salinan 720p.
- Berkas yang dikirim lewat chat **keluar dari komputer pengguna**. Kalau videonya memuat suara tiruan atau data pribadi, katakan itu sebelum mengirim, bukan sesudahnya.
- Sebutkan bahwa versi penuh hanya ada di komputer ini dan perlu dicadangkan sebelum hari presentasi.
- Laporkan terpisah: yang sudah diukur, yang belum bisa dinilai (rasa gerak, enak tidaknya suara), dan keputusan yang kamu ambil sendiri.
- Tandai isi layar yang bisa basi sebelum hari presentasi, misalnya status pekerjaan atau tanggal.
