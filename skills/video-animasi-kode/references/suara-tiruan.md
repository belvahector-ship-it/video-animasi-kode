# Suara tiruan untuk narasi

Syarat: orangnya setuju. Rekaman suara adalah data pribadi; proses di komputer pengguna saja. Mengirim contoh lewat chat berarti mengunggahnya, jadi katakan dulu.

## Rekaman contoh menentukan intonasi

Mesin meniru warna suara **dan** lagu bicaranya. Contoh yang berisi angka dibaca pelan menghasilkan narasi yang terdengar seperti mendikte, walau suaranya bersih.

1. Ambil 2-4 potongan 10-20 detik dari rekaman pengguna, dengan gaya berbeda. Utamakan saat orangnya **menjelaskan**, bukan membaca daftar.
2. Tulis `teksRekaman` persis seperti yang diucapkan.
3. Buat kalimat yang sama dengan tiap potongan. Pilih kalimat yang memuat pertanyaan dan nama atau istilah sulit.
4. Kirim, lalu biarkan pengguna memilih. Ukuran otomatis tidak bisa menilai kemiripan dan kewajaran.

## Rumus tiga nada (terbukti, dinilai "mantap" oleh pengguna)

Satu contoh untuk seluruh film menghasilkan narasi satu nada. Pakai **satu contoh per nada**, lalu pilih contohnya per adegan.

| Nada | Bayangkan sedang | Pakai untuk |
| --- | --- | --- |
| penasaran | membocorkan rahasia ke teman | pembuka, pertanyaan, jebakan |
| tenang | menjelaskan ke adik | cara kerja, kode, definisi |
| tegas | mengumumkan hasil mengejutkan | putusan, kejutan, kesimpulan |

1. **Naskah rekam:** kirim [naskah-rekam-nada.html](naskah-rekam-nada.html). Orang awam tidak paham panah naik turun; yang mudah diikuti adalah letak kata (tinggi dibaca tinggi), situasi yang dibayangkan, dan patokan "satu, dua, tiga.". Isinya sengaja bukan isi video.
2. **Potong per nada** dan rapatkan jeda dengan `kerangka-presentasi/alat/contoh_suara.py`: jeda paling lama 0,32 detik (0,22 untuk nada tenang), hasil 16-22 detik. Mesin meniru jeda dan tempo contoh, jadi contoh yang tersendat menghasilkan narasi tersendat.
3. **Ukur:** rentang nada contoh sebaiknya 13 semiton ke atas. Contoh lama 12,2 menghasilkan narasi 12,1-12,8; contoh baru 13,3-14,8 menghasilkan 13,8-14,6 pada lima adegan yang sama.
4. **Teks contoh** ditulis persis seperti yang terucap, lengkap dengan tanda bacanya.
5. **Buat** dengan 32 langkah dan laju 1,15. Kalau adegan masih lambat, percepat 1,08-1,18 kali dengan `atempo`; jangan ubah adegan pendek yang dramatis.
6. **Beri jeda** 0,9-1,1 detik antaradegan, lalu samakan keras suara ke -16 LUFS.
7. **Uji satu menit dulu** dengan adegan dari ketiga nada, minta penilaian, baru buat semuanya. Tanpa kartu grafis, pembuatan sekitar 6 kali panjang suaranya.
8. **Hitung ulang durasi.** Nada yang lebih hidup sekitar 12% lebih panjang. Cek batas durasi video sebelum membuat semuanya, dan pangkas kalimat bila lewat.

## Membuat ulang satu film penuh

Pengalaman dari satu film 44 adegan, 14 menit 38 detik, yang suaranya diganti setelah gambarnya jadi.

1. **Tinjauan otomatis hanya penyaring.** Dari 15 adegan yang ditandai, hanya 5 yang patut dibuat ulang; sisanya beda ejaan nama atau ucapan yang memang lambat. Bandingkan transkrip semua percobaan sebelum memutuskan.
2. **Jangan mengulang satu adegan karena satu kata.** Buat ulang kalimatnya saja, lalu sambung di jeda antarkalimat. Samakan kerasnya, beri pudar 15 milidetik di kedua sisi, lalu transkrip lagi hasil sambungannya.
3. **Samakan tempo antaradegan.** Hitung suku kata per detik tanpa jeda, tentukan satu laju sasaran, dan percepat yang lambat dengan `atempo`, paling banyak 1,2 kali. Jangan memperlambat yang sudah cepat. Laju sasaran bisa dihitung mundur dari batas durasi video.
4. **Jangan mengandalkan waktu per kata dari transkripsi** untuk mencocokkan gerakan: pernah meleset 1,5 detik. Kalau kata-katanya sama, cocokkan suara lama dengan suara baru memakai `kerangka-presentasi/alat/sejajar.py`. Selisihnya terhadap ucapan sekitar 0,08 detik (median).
5. **Gerakan tidak perlu ditulis ulang.** Ubah waktu baru menjadi waktu lama di satu tempat, yaitu saat adegan digambar. Efek bunyi, subtitle, dan bab YouTube memakai peta yang sama ke arah sebaliknya.
6. **Kalimat yang dibuang** diberikan sebagai rentang `AWAL-AKHIR`. Gambarnya tetap muncul tetapi lebih cepat, jadi isinya masih terbaca. Potongan lebih dari sekitar 5 detik perlu dilihat satu per satu.
7. **Perbarui paket unggah.** Bab, subtitle, dan durasi versi lama tidak cocok lagi begitu suaranya berubah.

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

Sebelum diunggah ke YouTube: pilih "Ya" pada pertanyaan konten yang diubah atau sintetis, jangan aktifkan monetisasi bila memakai bobot nonkomersial, cek lisensi musik dan efek bunyi, dan pastikan data pribadi yang terlihat (nomor identitas, nama orang lain) memang boleh dipublikasikan.
