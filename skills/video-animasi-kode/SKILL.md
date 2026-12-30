---
name: video-animasi-kode
description: Pemandu untuk membuat video BERNARASI dari kode, dari naskah atau slide sampai MP4 bersuara. Mengatur dua skill lain, video-generate (gambar) dan voice-generate (suara). Pakai saat pengguna minta video lengkap dengan voiceover atau suara tiruannya, video presentasi atau proposal bernarasi, atau mengganti suara video yang sudah jadi. Untuk video bisu saja langsung pakai video-generate; untuk suara saja langsung pakai voice-generate.
---

# Video bernarasi dari kode

Skill ini hanya **mengatur urutan dan serah terima**. Cara membuat gambar ada di `video-generate`, cara membuat suara ada di `voice-generate`. Jangan menyalin isinya ke sini.

## 1. Tentukan yang diperlukan

| Permintaan | Panggil |
| --- | --- |
| Video bisu, klip, memoles tampilan | `video-generate` saja |
| Narasi, podcast, kloning suara | `voice-generate` saja |
| Video dengan rekaman pengguna sendiri | `video-generate` saja |
| Video dengan suara buatan | keduanya, ikuti urutan di bawah |

Kalau skill yang diperlukan belum terpasang, berhenti dan beri tahu pengguna cara memasangnya:

```
/plugin install video-generate@video-animasi-kode
/plugin install voice-generate@video-animasi-kode
```

Kalau hanya suaranya yang tidak tersedia, tawarkan video bisu atau rekaman pengguna.

## 2. Urutan kerja

Claude berperan sebagai pengatur tugas: menentukan urutan, menjalankan yang lama di latar belakang, memeriksa hasil tiap bagian sebelum diserahkan ke bagian berikutnya, dan mencatat.

| Langkah | Skill | Keluar | Lanjut bila |
| --- | --- | --- | --- |
| 1. Rancangan: tema, alur, papan adegan, naskah, nada tiap adegan | `video-generate` | `narasi.json` | **STOP: disetujui pengguna** |
| 2. Draf ringan seluruh video, tanpa suara | `video-generate` | draf dan lembar kontak | **STOP: alur dan tata letak disetujui** |
| 3. Contoh suara, satu kalimat per nada | `voice-generate` | satu berkas dengar | **STOP: dipilih dengan telinga pengguna** |
| 4. Semua suara | `voice-generate` | `suara/mentah/` | tidak ada yang berstatus `SALAH` |
| 5. Waktu adegan mengikuti suara, poles beberapa adegan contoh | `video-generate` | potongan bersuara | **STOP: gaya, tempo, dan bunyi disetujui** |
| 6. Poles sisanya, render, gabung, periksa | `video-generate` | MP4 dan salinan 720p | semua pemeriksaan lolos |

- Pembuatan suara di komputer dan render sama-sama berat: jalankan bergantian. Yang boleh bersamaan dengan pembuatan suara hanya menulis kode adegan dan gambar cek seperlunya. Suara yang dibuat di Kaggle boleh berjalan bersamaan dengan apa pun.
- Kalimat yang diubah sesudah langkah 4 harus dibuat ulang suaranya. Karena itu naskah dikunci di langkah 1.
- Kalau pengguna berkata "lanjutkan sampai selesai", STOP di langkah 5 boleh dilewati. STOP naskah dan pilihan suara tetap.

## 3. Satu folder, satu format serah terima

Satu video satu folder proyek, dipakai kedua skill. Berkas penghubungnya hanya ini:

| Berkas | Dibuat oleh | Dipakai oleh |
| --- | --- | --- |
| `narasi.json`: `id`, `judul`, `babak`, `nada`, `teks` | `video-generate` | keduanya |
| `ucapan.json`: ejaan istilah | mana saja | keduanya |
| `suara/mentah/<id>.wav` dan `<id>_kata.json` | `voice-generate` | `video-generate` |

Kecocokan versi: pemandu 2.x memakai `video-generate` 1.x dan `voice-generate` 1.x.

## 4. Log

Catat di `LOG.md` folder proyek, satu baris per kejadian: waktu, yang dikerjakan, hasilnya. Isi: persetujuan pengguna, setelan, lama proses, kegagalan beserta sebabnya, dan koreksi. Beri perkiraan waktu dari angka di log, bukan tebakan. `voice-generate` juga menulis `suara/LOG.md` sendiri.

## 5. Menyerahkan

Sebutkan: lokasi berkas, durasi, yang sudah diukur, yang perlu ditonton atau didengar pengguna, dan keputusan yang kamu ambil sendiri. Berkas yang dikirim lewat chat keluar dari komputer pengguna; kalau memuat suara tiruan, katakan sebelum mengirim. Unggah dilakukan pengguna sendiri.

Pelajaran baru dicatat ke skill yang bersangkutan: soal gambar ke `video-generate`, soal suara ke `voice-generate`, soal urutan ke sini.
