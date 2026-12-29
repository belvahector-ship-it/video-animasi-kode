# video-animasi-kode

Alur kerja untuk [Claude Code](https://claude.com/claude-code) yang mengubah topik, naskah, atau slide menjadi video MP4. Semua gambarnya digambar kode dan dirender di komputer sendiri.

*A Claude Code plugin (in Indonesian) for turning a topic, script or slide deck into a code-drawn MP4, rendered locally. It shares a workflow and a searchable index of 157 motion recipes, not a turnkey app.*

Yang dibagikan di sini adalah **alur kerja dan pengetahuannya**, bukan aplikasi jadi. Alat dan bahannya disiapkan sendiri.

## Isinya

| Bagian | Kegunaan |
| --- | --- |
| [Jalur presentasi](skills/video-animasi-kode/references/presentasi.md) | Slide menjadi video mendatar bernarasi; gerak terikat pada kata yang diucapkan |
| [Kerangka presentasi](skills/video-animasi-kode/kerangka-presentasi) | Proyek Remotion berisi contoh tiga adegan, skrip suara, render, penggabungan, dan pemeriksaan |
| [Jalur klip](skills/video-animasi-kode/SKILL.md) | Panduan dan contoh kode untuk klip pendek dengan three.js dan kanvas 2D |
| [Indeks 157 resep](skills/video-animasi-kode/references/resep/indeks.md) | Fungsi, energi, lama, syarat, dan bentrokan tiap gerak atau transisi |
| [Aturan paduan](skills/video-animasi-kode/references/resep/aturan.md) | Cara memilih dan memadukan beberapa resep dalam satu video |
| [Sentuhan kosmetik](skills/video-animasi-kode/references/kosmetik.md) | Dari draf ringan ke tampilan akhir: diagnosis, lapisan, takaran, dan kesalahan umum |
| [Suara tiruan](skills/video-animasi-kode/references/suara-tiruan.md) | Opsional; hanya dengan izin pemilik suaranya |

## Alurnya

1. Rancang tema, alur, dan papan adegan, termasuk gerak dari indeks, lalu berhenti untuk disetujui.
2. Buat draf ringan seluruh video, lalu berhenti untuk ditanggapi.
3. Siapkan suara dan aset.
4. Diagnosis draf, poles beberapa adegan contoh, lalu berhenti untuk ditanggapi.
5. Poles sisanya, render, gabungkan, dan periksa hasilnya.

## Memasang

Di Claude Code:

```
/plugin marketplace add belvahector-ship-it/video-animasi-kode
```

```
/plugin install video-animasi-kode@video-animasi-kode
```

Lalu minta saja, misalnya: "ubah slide ini jadi video presentasi 5 menit".

Indeks resep juga bisa dipakai langsung dengan Node.js:

```
cd skills/video-animasi-kode/references/resep
node resep.mjs cari fungsi=proses nada=P energi=1-3
node resep.mjs cek latar=gelap blur-slide list-reveal speed-ramp-freeze:B
```

## Alat, bahan, dan lisensinya

Tidak satu pun alat di bawah ini disertakan di repo. Lisensinya dicek pada 25 Desember 2026; periksa lagi di sumbernya sebelum dipakai.

| Alat | Dipakai untuk | Lisensi |
| --- | --- | --- |
| [Claude Code](https://claude.com/claude-code) | menjalankan alur ini | layanan Anthropic, butuh akun |
| [Node.js](https://nodejs.org) dan Google Chrome | skrip dan render | lihat situs masing-masing |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) dengan `zscale`, `tile`, `loudnorm` | suara, penggabungan, pemeriksaan | LGPL 2.1+; menjadi GPL pada sebagian build |
| [Remotion](https://github.com/remotion-dev/remotion) 4.0.484 | jalur presentasi | [lisensi khusus](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md): gratis untuk perorangan, nirlaba, dan perusahaan sampai 3 karyawan; selebihnya perlu lisensi perusahaan |
| [React](https://github.com/facebook/react) | jalur presentasi | MIT |
| [three.js](https://github.com/mrdoob/three.js) | jalur klip | MIT |
| [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) | jalur klip | MIT; pembuatnya kini menyarankan Mediabunny |
| [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | kartu lengkap dan kode contoh tiap resep (disarankan) | Apache-2.0; sebagian bunyinya berlisensi lain |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | suara tiruan lokal (opsional) | AGPL-3.0 |
| [OmniVoice](https://github.com/k2-fsa/OmniVoice) | model suara asal (opsional) | kode Apache-2.0; **bobot model CC BY-NC, nonkomersial** |
| [OmniVoice-GGUF](https://huggingface.co/Serveurperso/OmniVoice-GGUF) **Q8** (`omnivoice-base-Q8_0.gguf`, sekitar 945 MB) | versi ringkas OmniVoice yang dipakai untuk kloning suara (opsional) | **CC BY-NC 4.0, nonkomersial** |

Tanpa VoiceStudio, pakai rekaman suara sendiri atau buat video tanpa suara.

## Pernah diuji di

Diuji oleh pembuatnya di satu PC:

- Intel Core i3-10105F, RAM 16 GB, AMD Radeon RX 580
- Windows 11 Pro, Node.js 26
- Claude Code 2.1.354, terutama dengan Claude Opus 5.6
- Kloning suara: OmniVoice GGUF **Q8** lewat VoiceStudio, mesin `omnivoice-gguf`, 32 langkah, GPU lewat Vulkan

| Yang diuji | Hasil |
| --- | --- |
| Alur presentasi (Remotion) | Satu video bernarasi 8 menit 47 detik, 1080p, 30 fps |
| Kerangka presentasi di repo ini | Film contoh pendek dirender, digabung, dan diperiksa sampai selesai |
| Mesin three.js, cikal bakal jalur klip | Satu video bernarasi sekitar 14 menit |
| Indeks resep | Kelengkapan 157 kartu dan skrip pencarinya sudah dicek; **belum dipakai di video penuh** |

Ini catatan pengalaman pribadi, bukan jaminan, sertifikasi, atau dukungan resmi dari Anthropic. Di perangkat lain hasilnya bisa berbeda.

## Terima kasih

Terima kasih terbesar untuk **[Wei Yihao](https://github.com/Vincentwei1021)**, pembuat **[video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)**. Ke-157 resep di indeks ini diringkas dan diterjemahkan dari kartu buatannya. Kalau indeks ini berguna, kunjungi dan beri bintang repo aslinya.

Sebagian kartu itu juga terinspirasi [anime.js](https://github.com/juliangarnier/anime), [remotion-bits](https://github.com/av/remotion-bits), dan karya beberapa perancang gerak. Daftar lengkapnya ada di [catatan sumber video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ATTRIBUTION.md).

Terima kasih juga kepada para pembuat Remotion, React, three.js, mp4-muxer, FFmpeg, VoiceStudio, OmniVoice, dan OmniVoice-GGUF.

Proyek ini tidak berafiliasi dengan proyek-proyek tersebut.

## Lisensi

[Apache-2.0](LICENSE). Rincian bagian yang berasal dari video-shotcraft ada di [NOTICE](NOTICE) dan [KREDIT.md](skills/video-animasi-kode/references/resep/KREDIT.md).

Tiru suara atau tampilkan wajah seseorang hanya dengan izinnya, dan beri label pada suara sintetis.
