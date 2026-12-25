# Indeks resep animasi dan transisi

157 kartu dari video-shotcraft (Apache-2.0, lihat [KREDIT.md](KREDIT.md)). Jangan baca berkas ini utuh: saring dengan `node resep.mjs cari ...`, lalu buka kartu aslinya. Cara pakai dan aturan: [aturan.md](aturan.md).

Kolom:
- **fungsi**: buka, judul, babak, sambung, tunjuk, daftar, angka, proses, banding, interaksi, suasana, puncak, tutup
- **nada**: P = presentasi, O = produk/promosi, H = hiburan
- **E**: energi 1 (tenang) sampai 5 (hentakan); 0 = teknik yang menumpang pada adegan lain
- **dtk**: lama khas dalam detik; 0 = mengikuti adegan
- **syarat**: B bunyi wajib, G latar gelap, T latar terang, R gambar sumber resolusi tinggi, M huruf monospace, 1x/2x batas pemakaian per video
- **hindari**: resep yang tidak dipakai dalam video yang sama; awalan ~ berarti hanya jangan bersebelahan atau dalam satu adegan

Fungsi, energi, lama, syarat, dan hindari diringkas dari kartu. Nada adalah penilaian penyusun indeks. Kartu dengan beberapa gaya (A, B, C) hanya diberi satu nilai energi, yaitu nilai tengahnya; energi tiap gaya ada di kartu aslinya.

## camera

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| basic-3d-scene | daftar,babak | PO | 3 | 6 | - | Kartu tersebar di ruang 3D, kamera terbang dari satu ke berikutnya lalu menampilkan semuanya. Untuk peta konsep atau tiga langkah; teks kartu miring harus pendek | - |
| crash-zoom-punch | tunjuk,puncak | POH | 5 | 3 | R,2x | Kamera menghantam satu sasaran dalam 6 bingkai: memantul (ringan) atau berhenti bergetar (berat). Untuk "lihat ini!" | - |
| cursor-flyover | tunjuk,daftar | PO | 3 | 6 | R | Satu halaman dilihat utuh, lalu kamera dan kursor mengunjungi empat sudutnya. Untuk tur dasbor atau aplikasi | - |
| depth-layer-moves | suasana,tunjuk | POH | 3 | 5 | R | A lapisan bergeser beda kecepatan sehingga gambar datar punya kedalaman; B dolly-zoom, latar menekan subjek yang diam (sekali saja) | - |
| graze-face-tour | daftar,tunjuk | O | 4 | 5 | R | Kamera terbang rendah di atas permukaan antarmuka, teks jatuh menempel satu per satu dengan bayangan | ~steep-tilt-glide |
| overhead-camera-moves | buka,sambung | PO | 3 | 5 | - | A halaman rebah lalu tegak seperti denah diangkat; B menyusuri beberapa kartu di meja lalu menukik ke satu pilihan | crane-rise-reveal,~space-camera-moves |
| space-camera-moves | proses,buka,puncak | PO | 5 | 5 | R,2x | A komponen terurai di ruang lalu menyatu ("tersusun dari apa"); C menukik dari pandangan luas ke satu pokok | ~overhead-camera-moves |
| steep-tilt-glide | daftar | O | 4 | 4 | R | Halaman berdiri miring 60 derajat dan meluncur melewati kamera yang diam. Untuk halaman panjang | ~graze-face-tour,~runway-ground-skim |
| tension-camera-moves | suasana,tunjuk,puncak | POH | 3 | 5 | 2x | Kamera sebagai emosi: A waktu beku dan diputari, B miring lalu lurus (masalah beres), C dorong pelan (menegang), D mundur sampai tinggal satu hal | ~speed-ramp-freeze,~impact-feedback,~outro-group-photo-launch |
| terminal-3d | proses,daftar | PO | 3 | 6 | - | Tiga jendela terminal di ruang, tiap perintah satu perhentian. Untuk alur kerja baris perintah | - |

## data

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| avatar-grid-radial-build-colorize | angka,proses | PO | 3 | 5.6 | - | Kisi tumbuh dari tengah, lalu sebagian kecil memerah. Untuk anomali, proporsi, atau kasus khusus di dalam populasi | - |
| before-after-slider-scrub | banding | PO | 3 | 4.5 | - | Garis pemisah menyapu cepat lalu pelan, sebelum menjadi sesudah. Tata letak kedua versi harus sama dan versi "sebelum" harus asli | - |
| chart-live-moves | angka,proses | PO | 4 | 5 | - | Grafik sebagai cerita: A garis waktu nyata dengan lonjakan, B titik berkumpul menjadi kelompok lalu angka, C nilai menembus sumbu sehingga skala berubah. Harus data sungguhan | - |
| counter-confetti | angka,puncak | OH | 5 | 4.6 | B,1x | Angka berlari lalu konfeti meledak sedikit sebelum angka tiba. Untuk capaian yang memang pantas dirayakan | ~particle-celebrate-hits |
| cycle-glass-node-morph | proses | PO | 4 | 8.6 | - | Subjek mengecil ke pusat diagram, tiga tahap siklus muncul lalu menjadi simpul kaca. Untuk siklus atau umpan balik tiga tahap | - |
| gauge-readout-moves | angka | PO | 4 | 4.5 | - | A jarum menyapu penuh lalu kembali ke nilai asli; B jarum diam, pita skala yang bergerak. Untuk metrik kinerja | - |
| hatch-depth | angka,banding | PO | 3 | 4.4 | - | Batang arsir (rencana, kosong) berubah menjadi batang padat berisi nilai. Untuk "dari rancangan menjadi data nyata" | - |
| odometer-digit-roll | angka,puncak | POH | 4 | 5 | 1x | Digit berputar dan terkunci satu per satu dari kiri. Untuk satu angka utama selayar penuh, maksimal 6 digit; bunyi klik sangat membantu | - |
| particle-celebrate-hits | angka,puncak | OH | 4 | 4 | - | A dua meriam konfeti untuk capaian besar (sekali); B percikan kecil tiap kelipatan angka | ~icon-performance-moves,~slam-entrance-moves,~impact-feedback,~card-flock-tumble |
| particle-sand-fill | angka,banding | PO | 4 | 4.5 | - | Butiran jatuh menumpuk menjadi batang. Untuk akumulasi atau perbandingan 3-5 nilai, bukan grafik padat | - |
| ring-diagram-annotation-reveal | proses | PO | 4 | 6.3 | - | Subjek penuh layar menyusut menjadi diagram cincin, lalu bergeser memberi ruang keterangan. Untuk mendefinisikan konsep: benda, struktur, lalu istilah | - |
| scroll-brake-moves | daftar,tunjuk | PO | 4 | 5 | 1x | Daftar panjang melesat lalu mengerem tepat di satu baris; B ditambah bidik. Untuk "dari sekian banyak, yang ini" | - |
| timeline-travel | proses,daftar | PO | 4 | 4.5 | 1x | Kamera menyusuri garis waktu dan berhenti di titik terakhir. Untuk sejarah, perkembangan, atau tahapan | - |

## effects

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| assemble-then-type-flyin | buka,proses | PO | 4 | 5.2 | G | Kerangka tanpa teks terbang masuk, lalu huruf-hurufnya. Dua tahap: struktur dulu, isi kemudian | ~scanline-assemble-flyin |
| aurora-bloom-bg-flip | babak,puncak | POH | 4 | 5.2 | - | Latar terang berpendar pelan lalu mendadak gelap sambil kalimat berganti. Untuk titik balik cerita: "dulu ... lalu semuanya berubah" | - |
| brand-frame-snap | babak | PO | 3 | 4.3 | 2x | Bingkai warna mengelilingi layar dan berganti warna seketika saat pindah mode. Satu warna satu arti di seluruh video | - |
| dashboard-glow-highlight-pill | tunjuk,puncak | O | 5 | 2 | G | Cahaya menjelajah dasbor, memanjang, lalu menggambar tepi satu jendela. Gaya hitam-emas | - |
| fui-hud-moves | tunjuk,suasana | POH | 4 | 3 | 2x | A garis membuka menjadi panel seperti layar tabung (gelap); B empat sudut bidik mengunci sasaran tanpa menghentikan gambar | ~glow-flyline-moves |
| glow-flyline-moves | proses,suasana | PO | 3 | 5 | G,1x | A bola cahaya melayang sebagai latar; B garis cahaya menghubungkan dua kartu; C keduanya beresonansi. Untuk aliran data | ~dataviz-landscape-open,~fui-hud-moves |
| icon-performance-moves | tunjuk,puncak | POH | 4 | 4 | - | A centang meledak sebagai tanda selesai; B ikon melompat makin tinggi minta diperhatikan | ~particle-celebrate-hits |
| impact-feedback | puncak | OH | 5 | 0 | B,1x | Menumpang pada benda yang mendarat: B waktu berhenti sejenak dan angka combo; C bingkai negatif gaya anime | riso-print-hits,~speed-ramp-freeze |
| light-play-moves | judul,tunjuk | PO | 3 | 5 | G,2x | A senter menyapu judul; B kilau sekali di kartu utama; D huruf mendarat dan berpendar | spotlight-hero-card |
| line-boil | suasana,judul | POH | 1 | 0 | - | Garis tepi huruf bergetar halus tiap 3 bingkai seperti digambar ulang. Menumpang pada judul yang lama diam; satu kelompok saja | - |
| radial-ripple-phone-chips | suasana,daftar | O | 1 | 5.6 | T | Ponsel di tengah riak lingkaran, layar menggulir, label fitur di kiri-kanan. Untuk aplikasi seluler | - |
| riso-print-hits | judul,puncak | POH | 5 | 4.5 | - | Cetakan dua warna meleset lalu pas: A sekali hantam; B tiap ketukan musik (bunyi wajib). Versi kertas dari efek glitch | impact-feedback |
| scan-bracket-sweep | proses | PO | 2 | 5 | - | Dokumen diam dipindai cahaya bolak-balik. Untuk "isi ini sedang diperiksa atau dibaca mesin" | - |
| scanline-annotate-focus | proses,tunjuk | PO | 3 | 4.6 | G | Garis pindai turun; bagian yang dilewati dibingkai dan diberi nama. Untuk membedah isi halaman atau gambar | - |
| scanline-assemble-flyin | buka,proses | PO | 4 | 4.6 | G | Garis pindai turun dan komponen terpasang tepat di belakangnya. Untuk "tersusun otomatis" | ~assemble-then-type-flyin |
| slam-entrance-moves | puncak,angka | OH | 5 | 3 | B,2x | A kartu dilempar dengan perspektif tajam; B skor jatuh berat; C benturan mendorong tetangganya. Satu sumber getar per adegan | ~montage-rhythm-moves,~impact-feedback |
| spotlight-sweep-moves | tunjuk,daftar,sambung | O | 2 | 4 | G | Di ruang gelap, benda hanya terlihat saat cahaya lewat: A lewat lalu padam, B bergeser rata, C menyala dari sudut | - |

## interaction

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| ai-stream-response | interaksi,proses | PO | 4 | 4.5 | - | Ringkasan jawaban muncul dulu, bukti menyusul baris demi baris, lalu selesai. Untuk keluaran AI atau pola "kesimpulan lalu bukti" | - |
| autolayout-gap-dial | interaksi,proses | PO | 3 | 4 | - | Satu angka diputar dan tata letak ikut bergerak serentak. Untuk hubungan parameter dan akibatnya; satu parameter saja | - |
| canvas-materialize-moves | proses | PO | 3 | 5 | - | A baris tabel terbang menjadi kartu di kanvas; B satu kalimat tumbuh menjadi pohon diagram, garis mendahului simpul | - |
| chip-grid-single-select-blackout | interaksi,tunjuk | PO | 2 | 5 | - | Lima pilihan, satu dipilih, sisanya memudar tanpa bergeser, lalu akibatnya muncul. Untuk memilih satu opsi | ~chip-lift-to-user-pill |
| chip-lift-to-user-pill | interaksi,tunjuk | PO | 3 | 5 | - | Satu kotak dipilih dari kisi lalu memanjang menjadi rincian. Untuk "dari banyak calon, ambil ini" | ~chip-grid-single-select-blackout |
| collab-cursor-moves | suasana,proses | POH | 3 | 4.7 | - | A dua kursor bernama bercerita tanpa antarmuka (sekali); B beberapa kursor melayang sebagai tim. Untuk kerja sama atau serah terima | - |
| command-palette-summon | interaksi | O | 3 | 4.5 | - | Layar meredup, kotak perintah turun, daftar menyempit saat diketik | - |
| glass-pill-dictation-typing | interaksi,suasana | O | 1 | 1.7 | G | Kotak suara berpendar, cahayanya padam seiring teks terketik. Jeda tenang di antara adegan ramai | - |
| hashtag-to-pill-materialize | interaksi,proses | PO | 3 | 3.5 | - | Kata terketik mendadak menjadi label, lalu mengecil ke tempatnya. Perubahan harus potongan keras. Untuk pelabelan atau kategori | - |
| input-trigger-moves | interaksi,buka | OH | 4 | 5 | B,2x | A kursor mengeklik lalu kamera mendekat dan mundur; C tombol papan ketik ditekan dan memicu ledakan ke adegan baru | trailer-grammar-moves |
| picker-carousel-feature-cycle | daftar,interaksi | PO | 3 | 3.6 | - | Bingkai pilihan diam, isinya bergulir dan berhenti penuh di tiap butir. Untuk menyebut butir satu per satu | - |
| segmented-thumb-hero | interaksi,banding | PO | 3 | 3.5 | - | Sakelar dua pilihan diperbesar, geserannya menjadi cerita. Untuk "dari A ke B"; hanya dua pilihan | - |
| theme-switch-moves | interaksi,banding | O | 3 | 5 | 1x | Tampilan yang sama berganti gelap-terang: A disapu garis miring; B riak dari satu titik | ~beat-step-list-theme-cycle |
| type-and-filter | interaksi,proses | PO | 3 | 2.5 | - | Mengetik pencarian, kisi menyusut menjadi satu hasil, lalu dibuka. Untuk penyaringan atau seleksi; kecepatan harus seperti manusia | - |
| voice-waveform-live | interaksi,suasana | POH | 3 | 5 | - | Gelombang suara mengikuti bicara dan jeda. Kalau ada narasi, harus cocok dengan suaranya | - |

## opening

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| brand-ink-open | buka,judul | PO | 1 | 2.8 | - | Garis tinta, nama dicap huruf demi huruf, subjudul diketik, lalu diam. Pembuka tenang untuk judul atau nama | - |
| crane-rise-reveal | buka,proses | PO | 4 | 5 | R | Mulai dari satu baris data, kamera naik mundur sampai seluruhnya terlihat. Untuk "ini hanya satu dari sekian" | space-camera-moves,overhead-camera-moves |
| dataviz-landscape-open | buka,suasana | PO | 2 | 6 | G,1x | Aliran garis cahaya bergabung menjadi satu, label melayang. Pembuka abstrak bertema data | ~glow-flyline-moves |
| fracture | buka,sambung,puncak | OH | 5 | 5.2 | - | 25 ubin 3D menyatu menjadi satu gambar, diam sejenak, lalu terpencar keluar | - |
| icon-field-colorize | buka,daftar,tutup | PO | 3 | 3.5 | - | Lautan ikon abu-abu memenuhi layar lalu disapu warna. Untuk menunjukkan luasnya cakupan | - |
| letterspace-materialize | buka,judul,tutup | PO | 1 | 3.5 | - | Semua huruf ditulis bersamaan dan selesai bersamaan. Tenang dan mewah; huruf perlu digambar sebagai garis | - |
| magician-card-flourish | buka,puncak | OH | 5 | 4.2 | G | Kilat bintang lalu satu kartu melesat berputar ke kamera dan berhenti. Untuk memunculkan satu poster atau sampul | - |
| orbit-ring-title-open | buka,daftar,judul | PO | 3 | 4.3 | - | Delapan kartu mengorbit judul di tengah, isinya ikut bergerak. Untuk "ada satu rangkaian lengkap" | ~carousel-3d |
| spotlight-hero-card | buka,tunjuk | PO | 3 | 4.6 | R | Lampu sorot memilih satu kartu, kartu terangkat, tepinya dilingkari cahaya, lalu kembali. Untuk satu objek utama | light-play-moves |
| stroke-segment-build | buka,judul | OH | 3 | 4.5 | 1x | Potongan garis menyala acak dan baru terbaca di akhir. Untuk teka-teki judul 4-6 huruf yang sudah dikenal | - |
| text-as-mask | buka,judul,babak | POH | 4 | 5 | R | Gambar terlihat di dalam huruf besar, lalu huruf membesar sampai gambar memenuhi layar | transition-travel |

## outro

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| edit-hook-moves | tutup | OH | 2 | 5 | 1x | Logo sudah diam, tiba-tiba cuplikan 12 bingkai yang belum pernah tampil, lalu logo lagi. Kejutan penutup | - |
| grain-dissolve | tutup,puncak | O | 4 | 2 | - | Kalimat pecah menjadi butiran lalu memadat menjadi satu kata. Untuk "semua ini intinya satu" | - |
| logo-shrink-wordmark-lockup | tutup | O | 3 | 4.4 | G | Cincin neon mengecil menjadi ikon, nama dan slogan masuk berurutan | - |
| neon-triple-marquee | tutup,suasana | OH | 4 | 4.5 | G | Tiga baris kata raksasa bergulir berlawanan arah dan menyala bergantian. Mengulang tiga kata kunci | - |
| outro-group-photo-launch | tutup,puncak | O | 5 | 4.8 | 1x | Unsur dari semua adegan berkumpul mengelilingi nama. Penutup besar untuk rangkaian lengkap | ui-strip-away-outro,ui-to-brand-morph |
| ui-strip-away-outro | tutup | PO | 3 | 4.3 | G | Setelah satu klik, semua antarmuka menguap berurutan sampai tinggal satu tombol lalu nama. Untuk kerumitan yang hilang | outro-group-photo-launch |
| ui-to-brand-morph | tutup | O | 4 | 4.5 | - | Ikon atau kotak masukan berubah bentuk menjadi logo | outro-group-photo-launch |

## rhythm

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| beat-cut-moves | puncak | OH | 5 | 4.3 | B,1x | A potongan makin rapat ke satu objek; B tiga kilat kamera. Sesudahnya wajib diam lebih lama | cel-flash-stomp |
| beat-step-list-theme-cycle | daftar,puncak | OH | 5 | 3.5 | B | Baris, kapsul, dan warna layar melompat pada ketukan yang sama. Untuk banyak sifat atau tema | cel-flash-stomp,~theme-switch-moves |
| montage-rhythm-moves | puncak,proses | OH | 5 | 4.5 | B | A layar hitam sunyi lalu meledak (sekali); B tiga gerakan sangat dekat lalu hasilnya; C reaksi berantai domino, maksimal tiga mata rantai | ~slam-entrance-moves,~impact-feedback |
| panel-grid-moves | daftar,banding | OH | 4 | 4.8 | B,1x | A sembilan kotak terisi acak; B kartu berganti susunan; C panel komik miring, satu subjek dari tiga sudut | wall-reveal-moves |
| quad-split-parallel-scenes | daftar,puncak | OH | 5 | 2.1 | - | Empat adegan kecil berjalan serentak dengan ketukan saling meleset. Untuk "banyak hal terjadi bersamaan" | - |
| rhythm-interrupt-moves | tunjuk,puncak | OH | 4 | 4.5 | B | B tiga lompatan mendekat tanpa gerak antara; C kedipan hitam makin rapat (sekali, berisiko bagi penonton peka cahaya) | ~speed-ramp-freeze |
| sakuga-timing-shift | tunjuk,puncak | OH | 4 | 5 | - | Gerak patah-patah lalu mendadak mulus saat klimaks. Rasa animasi tangan; titik perubahan harus ditandai | ~speed-ramp-freeze,~impact-feedback |
| smear-multiples | suasana | OH | 4 | 0 | - | Benda cepat meninggalkan empat bayangan yang bisa dihitung. Menumpang pada perpindahan; jangan digabung blur gerak | ~element-body-moves |
| spectrum-morph-ui | suasana,judul | OH | 3 | 4.7 | B,1x | Garis bawah judul pecah menjadi batang musik lalu kembali lurus. Harus mengikuti musik sungguhan | ~type-rhythm-sync |
| speed-ramp-freeze | tunjuk,proses | POH | 4 | 4.5 | 2x | A cepat, lambat, cepat; B gambar berhenti dan pokoknya dilingkari spidol. B sangat cocok untuk mengajar | ~impact-feedback,~tension-camera-moves |
| trailer-grammar-moves | buka,puncak | OH | 5 | 4.7 | B | A cuplikan kilat lalu hitam lalu mulai; B kartu kata berselang gambar; C ramai mendadak hening | input-trigger-moves |

## transition

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| bottom-push-stack-wipe | babak,sambung | PO | 3 | 1 | - | Babak baru mendorong babak lama ke atas, tiap babak punya warna. Untuk kerangka seluruh video; arah harus selalu sama | - |
| bubble-swarm-takeover | babak,sambung | OH | 4 | 4.3 | - | Gelembung (atau kelopak, ikon) memenuhi layar lalu menyibak adegan baru. Butuh benda hias yang memang milik temanya | - |
| card-flip-reveal | angka,banding,tunjuk | PO | 4 | 4.9 | - | Kartu dibalik: depan prosesnya, belakang hasilnya. Untuk pasangan sebab-akibat | - |
| card-flock-tumble | puncak,sambung | O | 5 | 4.5 | G,1x | Tiga halaman berputar berbaris, tersedot ke tengah, lalu cincin asap dan kata besar | ~particle-celebrate-hits |
| circle-match-iris | sambung,angka | PO | 4 | 4.7 | - | Lingkaran di adegan lama menjadi grafik lingkaran di adegan baru. Kedua lingkaran harus sepusat dan maknanya berpasangan | - |
| color-block-step-wipe | babak,sambung | OH | 4 | 2.5 | B | Blok warna membesar dalam 3-5 lompatan keras tanpa gerak halus. Rasa gim piksel | ~wipe-transitions |
| cube-navigation | daftar,babak | PO | 3 | 6 | - | Isi ditempel di enam sisi kubus, kamera berpindah sisi. Untuk 3-6 bagian dari satu kesatuan | ~page-turn-transitions |
| gradient-transition | suasana,babak | POH | 1 | 6 | - | Gradasi latar berubah pelan. Lapisan latar saja; redupkan bila ada teks di depannya | - |
| line-carry-transition | sambung,proses | PO | 3 | 5.3 | 1x | Garis dari adegan lama memanjang, kamera mengikutinya, lalu garis menjadi bingkai adegan baru. Tanpa potongan | - |
| mosaic-reframe | daftar,sambung | PO | 3 | 6 | - | 12 ubin berpindah di antara tiga susunan. Untuk isi yang sama dilihat dengan cara berbeda | - |
| page-turn-transitions | babak,sambung | PO | 4 | 4.5 | 2x | A kubus berputar (dua babak setara); B halaman terbelah dua (yang baru menggantikan yang lama) | ~cube-navigation |
| paper-plane-messenger | sambung,proses | POH | 3 | 5 | - | Pesawat kertas terbang dari jendela pengirim ke penerima, kamera mengikuti. Wujud benda harus sesuai tindakannya | - |
| print-texture-transitions | sambung,babak | POH | 3 | 4.3 | 2x | Tinta merembes memakan adegan lama. Lambat dan organik; hindari di atas wajah atau logo | - |
| shot-transitions | sambung | POH | 0 | 0 | - | Enam sambungan dasar: A kilat putih, B lewat gelap, C pindah fokus, D kartu kata di layar hitam, E sapuan kamera, F masuk lewat jendela. Pilih menurut beda energi | - |
| tear-streak-transitions | sambung,puncak | OH | 5 | 4.5 | - | Layar robek menjadi pita mendatar yang bergetar. Untuk gangguan atau lompatan mendadak | ~crash-zoom-punch |
| transition-hidden-cut | sambung,banding | POH | 0 | 0 | - | Potongan disembunyikan: A benda melintas, B dua sisi bertabrakan (hanya untuk dua pihak yang dibandingkan), C cahaya hangat bocor | - |
| transition-travel | sambung,judul | PO | 0 | 0 | R | A kartu kembali tepat ke tempatnya di daftar (rincian ke gambaran umum); C kamera menembus lubang huruf | text-as-mask |
| white-flash-logo-simplify-cut | tutup,sambung | O | 4 | 3.6 | B | Tulisan berwarna cair menjadi versi datar lewat satu kilat putih | - |
| wipe-transitions | sambung,babak | PO | 3 | 5 | 2x | A sapuan jarum jam (data diperbarui); B bilah kerai (berganti halaman). Batas sapuan harus bergaris terang; jangan pakai A dan B sekaligus | ~color-block-step-wipe |

## typography

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| blur-slide | judul | POH | 1 | 3.8 | - | Judul muncul kata demi kata dari kabur ke jelas. Pilihan bawaan untuk judul biasa; boleh berulang | - |
| brace-expand | judul,babak | PO | 3 | 3.8 | - | Kurung kurawal melebar dan membuka judul. Untuk topik teknis atau kode; judul pendek | - |
| cel-flash-stomp | puncak,judul | OH | 5 | 4.8 | B,1x | Tiga kata dicap satu per satu sementara latar berkedip | beat-cut-moves,beat-step-list-theme-cycle |
| countdown-arc-scatter | angka,judul | PO | 5 | 2.5 | T | Deret angka menyapu busur dan berhenti di satu angka yang lalu menjadi awal kalimat. Untuk "dari sekian menjadi sekian"; versi asli 1,1 detik terlalu cepat dibaca | - |
| document-typewriter-reveal | proses,interaksi | PO | 2 | 3.7 | - | Dokumen lengkap tertulis di belakang kursor. Untuk laporan atau naskah; semua teks akan dibaca penonton, jadi harus sungguhan | - |
| flying-words | suasana,daftar | POH | 5 | 6 | G | Kata kunci terbang melewati kamera seperti terowongan. Lapisan latar, bisa diulang mulus | - |
| glitch-cycle | proses,suasana | OH | 4 | 5.6 | G,M,B | Empat status berganti di satu baris lewat acakan huruf. Untuk "sistem sedang bekerja" | scramble |
| gradient-word-sweep | judul,puncak | O | 5 | 3 | G | Satu kata kunci dialiri cahaya sementara kata lain diam | - |
| lead-word-zoom-assemble | buka,judul | PO | 4 | 2.8 | - | Kata pertama memenuhi layar lalu mengecil ke tempatnya dan kalimat terbentuk di sekitarnya. Kata pertama maksimal 14 huruf | - |
| marker-underline-title | judul,tunjuk | POH | 1 | 1.5 | - | Coretan spidol cepat di bawah satu kata kunci. Penekanan murah dan aman | - |
| outline-word-fill | puncak,judul | O | 5 | 2.5 | G,B | Kata kosong mengecil ke tengah lalu terisi putih seketika. Satu kata pendek saja | word-relay-geometry |
| paper-title-card | babak,judul | PO | 1 | 1.8 | - | Satu kalimat dicap kata demi kata, satu kata diberi warna. Jeda napas dan penunjuk babak | - |
| pill-chip-slot-cycle-handled | daftar | O | 3 | 5 | T | Kata di dalam kapsul berganti, kapsul melebar dan mendorong kalimatnya | vertical-word-roll-blur-cycle |
| pill-slot-cycle | daftar,tutup | PO | 3 | 5.8 | - | Kalimat diam, ujungnya berganti beberapa kali, lalu ditutup satu kesimpulan. Untuk menyebut banyak butir dalam satu kalimat | - |
| scramble | judul,buka | OH | 4 | 3.2 | M | Huruf acak terkunci dari kiri ke kanan. Sekitar 20 huruf; kesan mesin memecahkan sandi | glitch-cycle,type-entrance-moves |
| split-flap-title | judul,angka | POH | 3 | 4.7 | B,1x | Papan jadwal bandara membalik huruf. Untuk tanggal, hitung mundur, atau pengumuman | - |
| text-column-converge | tutup,daftar | PO | 2 | 5.5 | M | Dua kata di sisi berlawanan berganti-ganti lalu sekali saja bertemu di tengah. Untuk mengungkap nama atau kesimpulan | - |
| title-demote-to-label | babak,judul | PO | 2 | 3 | - | Judul besar mengecil menjadi label sudut lalu isi tumbuh di bawahnya. Sangat cocok untuk babak presentasi; judul maksimal 3 kata | - |
| type-assembly-moves | judul | POH | 3 | 4.5 | - | A huruf naik bergantian; B huruf melayang lalu berkumpul; C jarak huruf mengembang; D huruf mengalir mengikuti kurva | - |
| type-entrance-moves | judul,buka | OH | 4 | 4.5 | - | A sandi terpecahkan; B huruf jatuh dan memantul lalu berbaris (jenaka) | scramble |
| type-rhythm-sync | judul,tunjuk | POH | 3 | 4.5 | B | A tebal huruf berdenyut mengikuti drum (energi tinggi); B kata terisi warna mengikuti narasi, maksimal 6 kata per layar | ~spectrum-morph-ui |
| typewriter-moves | judul,buka | POH | 3 | 5 | B | A perintah terminal diketik lalu pindah adegan; B salah ketik, dihapus, diganti (sekali). B bagus untuk meluruskan anggapan keliru | - |
| typing-code-block | proses | PO | 3 | 4.6 | M | Kode muncul per baris (baca hasil) atau per huruf (baca proses) dengan warna tetap. Pilih satu saja | - |
| vertical-word-roll-blur-cycle | daftar | PO | 3 | 5 | T | Ujung kalimat berputar seperti rol dan kata yang berhenti diberi warna | pill-chip-slot-cycle-handled |
| word-relay-filmstrip | daftar | PO | 2 | 6 | R | Kata kerja berganti di kanan, bukti gambarnya bergeser satu langkah di kiri. Untuk satu subjek dengan banyak kemampuan | - |
| word-relay-geometry | daftar,puncak | O | 4 | 6 | G | Tiga kata bergantian, masing-masing dengan bentuk geometri sendiri; kata ketiga menjadi kesimpulan | outline-word-fill |

## ui-entrance

| resep | fungsi | nada | E | dtk | syarat | makna dan pemakaian | hindari |
|---|---|---|---|---|---|---|---|
| avatar-bracket-carousel | daftar | PO | 3 | 5.2 | - | Bingkai di tengah kalimat diam, orang di dalamnya berganti. Untuk satu posisi dengan beberapa peran | - |
| bezier-source-converge-merge | proses | PO | 3 | 5.6 | - | Empat sumber mengalir lewat garis dan melebur ke satu titik. Untuk penggabungan data atau metode | - |
| card-stack | daftar,buka | PO | 4 | 4.2 | - | Delapan kartu menumpuk lalu mekar seperti kipas. Untuk "ada satu kumpulan" | - |
| carousel-3d | daftar,suasana | PO | 3 | 5.6 | G | Kartu berputar melingkar tanpa awal dan akhir. Lebih cocok sebagai latar | ~orbit-ring-title-open |
| cloner-depth-echo | proses,angka | PO | 3 | 4.5 | - | Satu kartu menjadi tujuh salinan lalu menyatu lagi. Untuk skala, ulangan, atau pemrosesan massal | - |
| deck-deal-flyin | daftar,puncak | PO | 5 | 2.6 | R | Setumpuk kartu dibagikan cepat ke kisi. Untuk jumlah banyak yang terus berdatangan; bukan adegan pertama | ~wall-reveal-moves |
| doc-park-left-pill-deal | daftar,proses | PO | 1 | 5.8 | - | Dokumen bergeser ke kiri dan tetap terlihat, kesimpulannya muncul satu per satu di kanan mengikuti narasi. Sangat cocok untuk presentasi | - |
| draw-svg-trace | tunjuk,judul | PO | 3 | 3.5 | - | Garis pena mengelilingi satu benda lalu isinya muncul. Untuk memperkenalkan satu bagan atau kartu | wall-reveal-moves |
| element-body-moves | tunjuk,suasana | POH | 3 | 5 | - | A benda memanjang saat melesat lalu mengempis; B satu kartu terangkat dan bayangannya melebar | ~smear-multiples |
| floating-glossy-label-pills | daftar | O | 3 | 4 | - | Empat panel berlabel bergeser seperti lorong, yang di tengah paling jelas | - |
| integration-hub-map | proses,puncak | O | 4 | 4.8 | G | Halaman lama dibalik menjadi pusat baru, semua sambungan menyala serentak | ~glow-flyline-moves |
| list-reveal | daftar | PO | 1 | 3.6 | - | Butir daftar masuk bergantian sementara seluruh daftar bergeser pelan. Aman untuk menemani narasi; sekitar 6 butir | - |
| list-stack-press | daftar,angka | PO | 3 | 3 | - | Kartu mendarat menekan tumpukan dan penghitung bertambah. Untuk akumulasi | - |
| morph-from-primitive | buka,proses | PO | 2 | 4.7 | - | Lingkaran menarik napas lalu menjadi bingkai kartu. Hanya untuk bentuk vektor, bukan foto | - |
| neon-frame-forerun | buka,tunjuk | O | 4 | 4.3 | G | Bingkai neon terbentuk dulu, halaman menyala, isinya jatuh menempel | ~neon-frame-orbit-drop |
| neon-frame-orbit-drop | buka,puncak | O | 4 | 4.3 | G | Kamera memutari halaman sementara semua isi mendarat serentak | ~neon-frame-forerun |
| page-waterfall-wall | daftar,suasana | PO | 3 | 5 | R,1x | Dinding halaman mengalir naik-turun tanpa henti. Untuk kesan jumlah, bukan untuk dibaca | - |
| paper-craft-moves | buka,tunjuk | POH | 3 | 4 | - | A kartu melayang ditempel dua selotip; B kartu berdiri seperti buku lipat. Gaya kertas buatan tangan | - |
| platform-hinge-rise | banding,proses | PO | 3 | 3.5 | - | Dua subjek terbuka dari balik panggung, lalu kesimpulan naik di bawahnya. Untuk "dua bukti, satu kesimpulan" | - |
| product-card-progressive-assemble | proses | PO | 3 | 5 | - | Kartu terisi kolom demi kolom, satu nilai dicoret dan diganti. Untuk ekstraksi data terstruktur | - |
| radial-wave | buka,suasana | PO | 4 | 3.8 | G | Kisi titik menyala dari pusat lalu balik lagi. Untuk penyebaran, cakupan, atau sistem menyala | - |
| research-card-stack-scroll | daftar,proses | PO | 4 | 4.8 | T | Kartu makalah berdatangan menumpuk, yang teratas selalu terbaca. Sangat cocok untuk tinjauan pustaka; maksimal 11 kartu agar akhirnya bersih | - |
| row-embed | daftar | PO | 3 | 2 | - | Baris turun dan terkunci ke tempatnya di halaman | - |
| runway-ground-skim | puncak,daftar | O | 5 | 4 | - | Kartu jatuh seperti hujan ke halaman rebah, lalu halaman berdiri | ~steep-tilt-glide |
| skeleton-reveal | proses,buka | PO | 3 | 5.7 | - | Coretan tangan menjadi kerangka lalu isi nyata. Untuk "dari gagasan sampai jadi"; ketiga tahap harus sejajar persis | - |
| svg-shape-morph | suasana,proses | POH | 1 | 5.2 | G | Satu bentuk berubah menjadi bentuk lain lalu kembali. Untuk adaptasi atau perubahan; jeda tenang | - |
| value-stagger-gradient | angka,suasana | PO | 4 | 5 | G | Batang muncul bertahap, lalu denyut menyebar dari tengah. Untuk spektrum atau distribusi | - |
| wall-reveal-moves | daftar,buka | PO | 3 | 4.5 | 1x | Isi sudah di tempat lalu menyala: A kotak demi kotak (gelap), B gelombang balik, C denah digambar | panel-grid-moves,draw-svg-trace,~deck-deal-flyin |
