# Sentuhan kosmetik

Dibaca saat membuat draf, dan sekali lagi sebelum memoles. Kosmetik adalah **lapisan di luar adegan**: kode isi tidak berubah, dan lapisannya bisa dimatikan kapan saja.

## Draf dulu, poles kemudian

1. Pengguna menyetujui rancangan: tema, alur, dan papan adegan.
2. Buat draf seluruh video. **STOP: minta tanggapan alur dan isi.**
3. Diagnosis dari lembar kontak draf, sampaikan paling banyak tiga masalah, lalu usulkan polesannya.
4. Poles dua atau tiga adegan contoh. **STOP: minta tanggapan**, baru poles semuanya.

**Draf harus layak ditonton: tidak pelit, tidak mewah.** Yang ditekan jumlah bingkai per detik, bukan mutu gambarnya.

| Sudah benar sejak draf | Sengaja ditunda ke polesan |
| --- | --- |
| urutan dan lama adegan | cahaya, pendar, butiran, bayangan halus |
| tata letak, ukuran teks, warna dan huruf tema | tekstur, bahan, dan detail benda |
| angka dan grafik dari data asli | gerak kamera dan transisi besar |
| isi layar sejak detik pertama | bunyi dan suara akhir |
| gerak sederhana: muncul, geser | gerak halus 30 bingkai per detik |

Kalau draf sudah enak diikuti tanpa polesan, polesan akan memperkuatnya. Kalau alurnya belum jelas, perbaiki drafnya; jangan ditutup dengan efek. Beri tahu pengguna bahwa gerak draf memang patah-patah.

## Cara berpikir

1. **Diagnosis dulu, efek belakangan.** Lihat lembar kontak draf dari jauh. Tulis paling banyak tiga masalah, misalnya "semua latar sama hitamnya" atau "separuh layar kosong". Tiap efek harus menjawab salah satunya; kalau tidak, buang.
2. **Pisahkan masalah tampilan dari masalah tata letak.** Kosmetik memperbaiki latar datar, kurang kedalaman, dan babak yang terasa sama. Kosmetik tidak memperbaiki layar kosong, teks terlalu banyak, atau teks terlalu kecil. Itu diperbaiki di adegannya.
3. **Isi selalu paling terang dan paling tajam.** Cahaya, debu, lantai, dan tepi gelap berada di belakang teks. Yang boleh di depan hanya butiran sangat tipis.
4. **Efek mengikuti makna.** Yang berpendar hanya warna penekanan. Hasil lemah atau nol tidak diberi pendar, sama seperti tidak diberi konfeti.
5. **Seragam di dalam babak, berbeda antarbabak.** Penonton merasakan pindah bagian dari warna cahaya, sebelum membaca judulnya.
6. **Ikuti dunia visual videonya.** Video datar dipoles dengan lapisan (tabel di bawah). Video bergaya benda nyata dipoles lewat cahaya, bahan, dan warna di dalam adegannya; jangan ditempeli kisi atau cahaya warna-warni.
7. **Uji dengan membandingkan.** Lihat versi polos dan versi poles pada bingkai yang sama. Kalau pada versi poles mata pergi ke latar, turunkan.

## Lapisan yang tersedia

Kodenya di `kerangka-presentasi/src/kosmetik.tsx`, diatur lewat `SUASANA` di `src/tema.ts`. Babak yang tidak ditulis di sana tampil polos.

| Lapisan | Menjawab masalah | Angka awal | Hindari |
| --- | --- | --- | --- |
| `Panggung` | latar datar, semua babak terasa sama | dua cahaya, alfa 0,15-0,34 | warna yang punya arti di isi, misalnya hijau = naik |
| lantai kisi (di `Panggung`) | bagian bawah kosong | mulai di y = 880 | menyala saat ada isi atau grafik di bawah; pakai `lantai: false` |
| `Debu` (di `Panggung`) | udara terasa hampa | 64 butir lembut 5-27 px, terang hanya di dekat cahaya | titik kecil yang tajam; terbaca sebagai bintang |
| tepi gelap (di `Panggung`) | mata tidak terarah ke tengah | 0,45 | memasangnya di depan teks |
| `Pendar` | penekanan kurang menonjol | 0,5-0,6; hasil lemah 0-0,2 | memendarkan teks putih |
| `Dorong` | adegan lama terasa berhenti | 2,5% selama satu adegan | adegan yang menyambung mulus (`SAMBUNG`) |
| `Kamera` | mata perlu diarahkan ke satu bagian; `Dorong` saja nyaris tidak terasa | pembesaran 1,18-1,25 dalam 1-2 detik, latar bergerak 35%-nya | memotong label atau titik nol grafik; bergerak saat angka hasil muncul |
| `Butiran` | gradasi gelap tampak bergaris | 0,07, diam | menggerakkannya; menaikkannya sampai terlihat sebagai bintik |
| `BilahBab` | penonton tidak tahu sudah sampai mana | tinggi 6 px di tepi atas | video dengan satu babak |
| `Sapuan` | pergantian babak terasa datar | 22 bingkai | adegan baru yang awalnya kosong; dipakai tiap adegan |
| `Banding` | "sebelum dan sesudah" sulit dibayangkan | garis diam minimal 2 detik di tengah | versi "sebelum" yang dibuat-buat |

`Kamera`, `Sapuan`, dan `Banding` tidak dipasang otomatis. Pakai `Sapuan` dan `Banding` masing-masing paling banyak sekali atau dua kali, dan hitung sebagai resep saat memeriksa urutan dengan `resep.mjs cek`.

## Video benda nyata (three.js)

Lapisan di `kosmetik.tsx` tidak dipakai di sini. Urutan kerja yang berhasil:

1. **Gelapkan dulu ruangannya** (lampu utama sekitar -70%, lampu langit -60%). Berkas cahaya di ruangan terang hanya menjadi kabut rata.
2. **Satu lampu hangat rendah dari samping**, dengan bayangan. Cahaya menyisir membuat relief kertas, gabus, dan kayu terlihat (`bumpMap`).
3. **Berkas volumetrik** di tahap akhir: jalan dari kamera ke permukaan memakai tekstur kedalaman (28 langkah), jumlahkan cahaya di dalam kerucut sempit, bagi menjadi guratan dengan derau. Kurangi di atas bidang terang supaya teks tidak pudar.
4. **Debu** hanya terang di dalam berkas, dan diletakkan di belakang kertas supaya tidak menutupi huruf.
5. **Gradasi:** bayangan didinginkan sekitar sepertiga, terang tetap hampir netral. Warna yang punya arti di isi tidak boleh bergeser.
6. **Detail benda utama** (lipatan, tepi, bayangan kecil) memberi perubahan paling besar. Kerjakan yang sedang ditatap penonton, bukan semuanya.
7. **Relief sungguhan untuk benda utama.** Logo, cap, atau ukiran yang ditempel sebagai gambar tetap terlihat datar. Ubah logonya menjadi peta tinggi (hitam putih, sedikit diburamkan), geser titik-titik jaring menurut tinggi itu (sekitar 170 x 420 titik untuk segel), hitung ulang arah permukaannya, dan gelapkan warna di cekungan. Lampu samping yang memunculkan reliefnya, jadi nyalakan sejak benda itu tampil.
8. **Adegan baca (kode, grafik) memakai takaran sendiri:** lampu samping hampir putih, lampu utama turun sekitar seperempat saja, bayangan didinginkan seperlima. Lampu hangat membuat kertas menjadi krem dan teks memudar.
9. **Logam butuh pantulan.** Jangan ikut meredupkan cahaya lingkungan, nanti kuningan menjadi cokelat kusam. Beri bibir, alur, dan tepi membulat supaya ada yang memantul.
10. **Alur halus harus lebih lebar dari beberapa piksel** pada jarak kamera terjauh; alur yang terlalu rapat memunculkan motif aneh saat kamera bergerak.
11. **Pakai benda yang bergerak sesuai maknanya, bukan kotak berlabel.** Dua bagian yang bekerja sama bisa menjadi dua roda gigi: datang satu per satu mengikuti narasi, merapat, baru berputar. Teksnya tetap diam supaya terbaca; yang berputar gigi dan bautnya.
12. **Roda gigi harus benar-benar bertaut.** Samakan modul (jarak pusat = modul × (n1 + n2) / 2), putar berlawanan arah dengan rasio n1/n2, dan hitung tumpang tindih kedua profil di beberapa sudut; hasilnya harus nol.
13. **Kode dibaca dulu, baru diperagakan.** Kamera dekat ke kode sebelum benda peraga datang, lalu mundur.

Berkas volumetrik penuh hanya untuk momen penting; adegan lain cukup setengahnya.

## Takaran menurut jenis video

| Jenis | Pakai | Lewati |
| --- | --- | --- |
| Sidang, seminar, kuliah | Panggung, Pendar tipis, Butiran, BilahBab, Dorong | teks per kata sepanjang video, stiker wajah |
| Penjelasan santai | semua di atas, satu Sapuan atau Banding | lebih dari satu efek besar dalam satu adegan |
| Media sosial, tegak | teks per kata, stiker wajah berizin, bilah tahap, Banding di 2 detik pertama | bilah atau teks di daerah tombol aplikasi |

Teks per kata dan stiker wajah belum ada kodenya di sini. Untuk teks per kata, detik tiap kata sudah tersedia di `waktu.json`.

## Kesalahan yang pernah terjadi

| Gejala | Sebab | Perbaikan |
| --- | --- | --- |
| Teks di pinggir meredup | tepi gelap dipasang di depan isi | pindahkan ke belakang isi |
| Label babak menabrak bilah kemajuan | dorongan kamera bertumpu di tengah, jadi bagian atas ikut naik | tumpu di atas (`50% 4%`) |
| Hasil yang belum terbukti tampak seperti kemenangan | pendar sama kuat di semua babak | atur `pendar` per babak |
| Sapuan membuka layar kosong | isi menunggu narasi, dan adegan lama sudah hilang | tumpuk adegan lama selama sapuan; isi tampil sejak awal |
| Berkas puluhan kali lebih besar (28 detik: 1,4 MB menjadi 62 MB) | butiran berganti tiap dua bingkai, sulit dikompres | butiran diam; pada potongan uji laju data turun dari 15,9 ke 2,9 Mbps |
| Berkas volumetrik gemetar | adegan diletakkan ribuan satuan dari titik nol, lalu letaknya dihitung lewat matriks balik dan kehilangan ketelitian | hitung relatif terhadap adegan; arah pandang dari sudut kamera, bukan dari matriks balik |
| Cahaya latar melompat di sambungan | waktu latar dihitung dari awal adegan | beri `mulai` = bingkai film |

## Pengalaman

Catatan uji nyata beserta penilaian penontonnya. Pakai angka yang dinilai "pas" sebagai titik awal, bukan sebagai aturan mati. Tambah satu baris tiap selesai satu video.

| Video | Yang dicoba | Penilaian | Pelajaran |
| --- | --- | --- | --- |
| Presentasi data, latar gelap, 28 detik (Des 2026) | cahaya biru-emas di babak masalah, ungu-emas di babak hasil | pas | dua warna cahaya redup per babak sudah cukup |
| sama | pendar 0,6 pada aksen; 0,15 pada hasil yang belum terbukti | pas | kuat pendar mengikuti kuatnya bukti |
| sama | sapuan emas 22 bingkai, sekali, di pergantian babak | pas | satu momen besar lebih terasa daripada banyak |
| sama | `Dorong` 2,5% | tidak terasa | kalau gerak kamera memang diinginkan, pakai `Kamera` |
| sama | `Kamera` 1,18-1,25 dalam 1-2 detik, latar ikut 35% | pas | label dan titik nol tetap utuh di layar |
| sama | `Debu` 64 butir lembut | pas | butir tajam terbaca sebagai bintang, butir lembut sebagai debu |
| Penjelasan bergaya papan penyelidikan, benda 3D, uji 8 detik (Des 2026) | ruang digelapkan, berkas volumetrik, relief, lipatan amplop | bagus, warna diterima | tiga putaran: kabut rata, lalu bayangan kehijauan, lalu berhasil setelah ruangan digelapkan |
| sama | segel lilin sebagai piringan dan gambar logo | kurang 3D | benda utama perlu relief sungguhan; versi timbulnya dinilai bagus |
| sama, adegan kode | dua kotak berbingkai untuk pengubah teks dan model | diminta diganti | pengguna memilih roda gigi kecil dan besar yang muncul bergantian lalu berputar bersama; versi rodanya disetujui |

## Cara memeriksa

1. Pilih dua adegan yang paling berbeda, satu teks dan satu data. Render polos dan poles, lalu tunjukkan dengan `Banding`. **STOP: minta tanggapan pengguna** sebelum memoles seluruh film.
2. Lihat bingkai awal, tengah, dan akhir. Dorongan kamera paling jauh ada di akhir, jadi teks terpotong muncul di sana.
3. Periksa teks redup terkecil di atas bagian latar yang paling terang.
4. Bandingkan ukuran berkas polos dan poles. Latar yang bergerak memang menambah ukuran, tetapi lonjakan puluhan kali berarti ada efek yang salah.
5. Gambar diam tidak memperlihatkan getaran. Ukur selisih kecerahan antarbingkai saat benda diam, lalu bandingkan dengan versi polos; nilainya harus setara.
6. Lihat salinan 720p di ponsel. Butiran dan gradasi halus paling mudah rusak oleh kompresi.
7. Catat gejala baru ke tabel di atas, beserta sebab dan perbaikannya.
