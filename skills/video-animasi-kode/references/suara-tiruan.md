# Suara tiruan untuk narasi

Syarat: orangnya setuju. Rekaman suara adalah data pribadi; proses di komputer pengguna saja. Mengirim contoh lewat chat berarti mengunggahnya, jadi katakan dulu.

## Rekaman contoh menentukan intonasi

Mesin meniru warna suara **dan** lagu bicaranya. Contoh yang berisi angka dibaca pelan menghasilkan narasi yang terdengar seperti mendikte, walau suaranya bersih.

1. Ambil 2-4 potongan 10-20 detik dari rekaman pengguna, dengan gaya berbeda. Utamakan saat orangnya **menjelaskan**, bukan membaca daftar.
2. Tulis `teksRekaman` persis seperti yang diucapkan.
3. Buat kalimat yang sama dengan tiap potongan. Pilih kalimat yang memuat pertanyaan dan nama atau istilah sulit.
4. Kirim, lalu biarkan pengguna memilih. Ukuran otomatis tidak bisa menilai kemiripan dan kewajaran.

## Kalau intonasinya aneh

Urutan dari yang paling murah:

1. Ganti potongan contoh.
2. Ubah naskah: pecah kalimat panjang, taruh koma di tempat orang berhenti.
3. Buat ulang dengan benih lain.
4. Rekam sendiri kalimat yang penting. Untuk intonasi ini yang paling pasti. Taruh sebagai `suara/mentah/<id>.wav`, lalu `TRANSKRIP=1 node alat/suara.mjs <id>`.

Menggeser nada per kata sesudah suara jadi pernah dicoba lewat tanda di naskah. Pendengarnya tidak menemukan perbedaan berarti, sedangkan durasinya bertambah sekitar 10%. Jangan dibangun lagi kecuali diminta.

## Ejaan bunyi

Istilah asing, singkatan, dan nama ditulis menurut bunyinya di `ucapan.json`; angka dieja otomatis. `terdengar` berisi ejaan transkrip yang bunyinya sama, supaya tidak dihitung salah. Untuk nama orang, coba 2-3 ejaan dan minta pemiliknya mendengarkan.

## Membaca hasil `suara.mjs`

- `lolos`: kata dan angka cocok. Belum tentu enak didengar.
- `DENGAR`: ada kata, tempo, atau suara pecah yang perlu didengar.
- `SALAH`: angka berbeda, kata hilang, atau lebih dari 10% kata berbeda. Kalau kesalahannya sama di dua benih, masalahnya ejaan, bukan keberuntungan: perbaiki `ucapan.json`.

Buat daftar adegan yang perlu didengar beserta alasannya, jangan hanya "semua selesai".

## Mesin suara

Contohnya memakai VoiceStudio bila terpasang: `http://127.0.0.1:3900/health`. Mode latarnya menutup diri setelah sekitar 10 menit menganggur, jadi cek dulu sebelum tiap antrean. Jangan menghentikannya. Tanpa kartu grafis, satu adegan 10-20 detik butuh sekitar 1-4 menit.

Model yang pernah diuji: [OmniVoice-GGUF](https://huggingface.co/Serveurperso/OmniVoice-GGUF) Q8 (`omnivoice-base-Q8_0.gguf`), mesin `omnivoice-gguf`, 32 langkah.

Bobot model OmniVoice berlisensi nonkomersial (CC BY-NC). Untuk promosi usaha atau video yang dimonetisasi, katakan dan cari model lain. Beri label "suara sintetis (AI)" di video.
