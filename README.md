# video-animasi-kode

Pemandu untuk [Claude Code](https://claude.com/claude-code) yang mengubah topik, naskah, atau slide menjadi **video bernarasi**. Repo ini hanya mengatur urutan kerjanya; pekerjaannya dilakukan dua skill terpisah.

*A Claude Code plugin (in Indonesian) that orchestrates two separate skills, one for code-drawn video and one for voice narration.*

| Repo | Tugas | Bisa dipakai sendiri |
| --- | --- | --- |
| **video-animasi-kode** (ini) | urutan kerja, titik persetujuan, serah terima antara gambar dan suara | tidak |
| [video-generate](https://github.com/belvahector-ship-it/video-generate) | gambar: klip pendek, video presentasi, polesan, render, pemeriksaan | ya |
| [voice-generate](https://github.com/belvahector-ship-it/voice-generate) | suara: rekaman tiga nada, kloning suara berizin, lokal atau Kaggle, pemeriksaan | ya |

Dipisah karena alat dan modelnya berbeda jauh, dan tidak semua orang butuh keduanya. Butuh salah satu saja? Pasang repo itu langsung.

## Memasang

Di Claude Code:

```
/plugin marketplace add belvahector-ship-it/video-animasi-kode
```

```
/plugin install video-animasi-kode@video-animasi-kode
```

```
/plugin install video-generate@video-animasi-kode
```

```
/plugin install voice-generate@video-animasi-kode
```

Lalu minta saja, misalnya: "ubah slide ini jadi video presentasi 5 menit pakai suara saya".

## Alurnya

1. Rancang tema, alur, papan adegan, dan naskah. Berhenti untuk disetujui.
2. Buat draf ringan seluruh video. Berhenti untuk ditanggapi.
3. Buat contoh suara tiap nada. Berhenti; pengguna memilih dengan telinganya.
4. Buat semua suara dan periksa kata serta bunyinya.
5. Cocokkan gambar dengan suara, poles beberapa adegan contoh. Berhenti untuk ditanggapi.
6. Poles sisanya, render, gabungkan, dan periksa.

Gambar dan suara bertemu di satu folder proyek lewat berkas yang tetap: satu WAV per adegan dan waktu tiap katanya.

## Dari versi 1.x

Semua isi versi 1.3.0 pindah ke dua repo di atas. Versi lamanya tetap ada di [rilis v1.3.0](https://github.com/belvahector-ship-it/video-animasi-kode/releases/tag/v1.3.0). Perubahannya di [CHANGELOG](CHANGELOG.md).

## Lisensi

[Apache-2.0](LICENSE). Alat, model, dan lisensi masing-masing tercantum di README kedua repo. **Bobot model suaranya nonkomersial.** Tiru suara atau tampilkan wajah seseorang hanya dengan izinnya, dan beri label pada suara sintetis.
