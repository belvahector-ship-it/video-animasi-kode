---
name: "video-animasi-kode"
description: "Bikin video animasi dari kode sampai jadi MP4, opsional voiceover atau suara tiruan pengguna: klip pendek (three.js + kanvas 2D) dan video presentasi dari slide (Remotion). Pakai saat diminta mengubah PPT, slide, proposal, topik, atau naskah jadi video, membuat video presentasi bernarasi, video penjelasan, konten pendek, klip iseng, atau animasi 3D."
---

# Video animasi dari kode

Ubah satu topik jadi video MP4 yang seluruhnya digambar kode, di komputer pengguna. Tujuannya eksplorasi dan bersenang-senang, nonkomersial. Pakai bahasa Indonesia santai.

Prinsip utama: **tiap frame adalah fungsi dari waktu**. Diberi detik ke-T, gambarnya selalu sama. Karena itu video bisa dirender lebih cepat atau lebih lambat dari aslinya tanpa patah-patah, dan satu frame bisa dicek tanpa merender semuanya.

## Pilih jalur

| Permintaan | Jalur |
| --- | --- |
| Slide, PPT, proposal, atau naskah presentasi menjadi video; mendatar; beberapa menit; narasi panjang | **Presentasi**: baca [references/presentasi.md](references/presentasi.md) dan pakai `kerangka-presentasi/` (Remotion). Bagian Alur dan Kerangka proyek di bawah tidak dipakai. |
| Klip pendek, video tegak, benda 3D, partikel, animasi iseng | **Klip**: teruskan ke Alur di bawah |

Kalau pengguna minta tampilannya dipercantik, dipoles, atau "dibuat seperti video ini", baca [references/kosmetik.md](references/kosmetik.md). Di jalur klip, ambil prinsip dan angkanya saja.

Kalau memakai suara tiruan, di jalur mana pun, baca juga [references/suara-tiruan.md](references/suara-tiruan.md) sebelum membuat contoh pertama.

## Alur

Berhenti di tiap tanda STOP. Render dan pembuatan suara makan waktu, jadi salah arah lebih murah diperbaiki di awal.

### 1. Brief

Tanyakan hanya yang belum jelas, sekali jalan:
- Topik dan satu hal yang harus diingat penonton
- Bentuk: tegak 1080x1920 (default) atau mendatar 1920x1080
- Durasi (default 15-30 detik untuk klip, lebih panjang untuk penjelasan)
- Suara: tanpa suara, musik milik pengguna, atau voiceover
- Gaya: warna, suasana, contoh kalau ada

### 2. Naskah dan papan adegan

Buat tabel: nomor, durasi, yang terlihat, yang bergerak, teks layar, narasi.
- 2 detik pertama harus sudah menarik, bukan logo atau salam.
- Satu adegan, satu gagasan. Teks layar maksimal sekitar 8 kata.
- Pilih gerak dan transisi dari indeks resep: ikuti [references/resep/aturan.md](references/resep/aturan.md). Kodenya untuk Remotion, jadi di jalur klip ambil gagasan dan angkanya saja.
- Narasi sekitar 2 kata per detik.
- Fakta dan angka harus punya sumber. Kalau tidak yakin, cari dulu atau buang.

**STOP: minta persetujuan rancangan: tema, alur, dan papan adegan.**

Setelah disetujui, buat dulu **draf** seluruh video dengan bentuk sederhana, lalu baru aset rinci dan polesan. Aturannya di bagian "Draf dulu, poles kemudian" pada [references/kosmetik.md](references/kosmetik.md). **STOP: minta tanggapan alur dan isi dari drafnya.**

### 3. Aset

Pilih cara termurah yang cukup:

| Kebutuhan | Cara |
| --- | --- |
| Ikon, bagan, bentuk datar | SVG atau kanvas 2D, tulis lewat kode |
| Benda 3D sederhana | geometri three.js, tekstur dari kanvas |
| Asap, api, bara, partikel | sprite atau titik, posisinya dihitung dari T |
| Foto atau ilustrasi rumit, 1-5 buah | tulis prompt-nya, minta pengguna membuat di Gemini atau GPT lalu menaruhnya di `aset/` |
| Gambar rumit, puluhan | tawarkan API model gambar; cek harga dan lisensi terbaru, minta izin sebelum memakai kunci atau biaya |

Benda 3D jangan terlihat seperti kotak polos. Pakai bentuk sedikit tak beraturan, variasi warna, kekasaran material, cahaya utama yang hangat, dan cahaya tepi supaya lepas dari latar.

Jangan meniru karakter, logo, atau karya orang lain. Wajah orang asli hanya dipakai kalau orangnya setuju, dan tidak diubah.

Render foto tiap aset, **buka dan lihat sendiri**, perbaiki, lalu tunjukkan.

**STOP: tunjukkan asetnya sebelum merangkai adegan.**

### 4. Rangkai adegan

Isi `film.js`. Aturannya:
- Jangan pakai `Date.now()`, `performance.now()`, `requestAnimationFrame`, `THREE.Clock`, atau `Math.random()` di dalam `gambar`. Semuanya membuat hasil render berubah-ubah. Untuk acak, buat sekali di `siap()` dengan benih tetap.
- Jangan menumpuk keadaan antarframe (`x += 1`). Hitung langsung dari `t` atau `T`.
- Pakai easing, bukan gerak lurus. Beri jeda sebelum pindah adegan.
- Muat huruf, gambar, dan tekstur sampai selesai di `siap()`.
- Video tegak: jauhkan teks penting dari 250 piksel teratas dan 350 piksel terbawah, karena tertutup tombol aplikasi.

Ambil foto di awal, tengah, dan akhir tiap adegan. Lihat semuanya: teks terpotong, tumpang tindih, terlalu gelap, salah ketik.

### 5. Suara (kalau dipakai)

Buat suara **sebelum** render penuh, karena durasi suara menentukan durasi adegan.

1. Tulis naskah versi ucapan: angka, singkatan, dan istilah asing dieja sesuai bunyinya.
2. Buat **kalimat yang sama dengan 2-4 potongan rekaman contoh**, minta pengguna memilih. Potongan contoh menentukan intonasi. Lanjutkan sisanya setelah cocok.
3. Buat per bagian, jadi yang salah saja yang diulang. Kalau ada alat transkripsi, cocokkan hasilnya dengan naskah dan tandai yang meragukan dalam tabel.
4. Gabungkan jadi `hasil/narasi.wav`, dengan jeda sekitar 0,6 detik di ujung tiap adegan.
5. Tulis `hasil/waktu.json`: daftar durasi tiap adegan dalam detik, **termasuk jedanya**, misalnya `[2.0, 4.6]`. Jumlahnya harus sama dengan panjang `narasi.wav`.

Kalau VoiceStudio terpasang (API lokal, biasanya `http://127.0.0.1:3900`), cek dulu apakah menyala dan jangan menghentikannya. Contoh skrip pemanggilnya ada di `kerangka-presentasi/alat/suara.mjs`. Kalau tidak ada, tawarkan rekaman suara sendiri atau video tanpa suara.

- Bobot model OmniVoice berlisensi nonkomersial (CC BY-NC). Kalau videonya untuk promosi usaha atau dimonetisasi, bilang dan cari model lain.
- Tiru suara seseorang hanya kalau orangnya setuju. Beri label "suara sintetis (AI)" di video.
- Jangan membuat suara bersamaan dengan render; keduanya berat.

### 6. Render dan periksa

Render penuh, gabungkan suara, lalu periksa:
- `ffprobe`: ukuran, jumlah frame, durasi gambar dan suara sama
- ambil beberapa frame dari MP4 akhirnya dan lihat
- jangan menimpa video lama; pakai nama baru

Laporkan lokasi berkas, durasi, ukuran, dan apa yang belum bisa dicek, misalnya rasa natural suaranya. Berkas yang dikirim lewat chat keluar dari komputer pengguna; kalau memuat suara tiruan atau data pribadi, katakan sebelum mengirim. Unggah ke media sosial dilakukan pengguna sendiri.

## Kerangka proyek

Buat folder baru per video. Butuh Node.js, Chrome, dan FFmpeg. Cek dulu yang sudah ada, dan minta izin sebelum memasang apa pun.

```
npm init -y
npm i three@0.188 mp4-muxer
```

### server.mjs

```js
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const akar = process.cwd(), port = +(process.env.PORT || 8765);
const tipe = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
fs.mkdirSync('hasil', { recursive: true });
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  if (q.method === 'POST' && u.pathname === '/simpan') {
    const nama = path.basename(u.searchParams.get('nama') || 'tanpa_nama');
    const w = fs.createWriteStream(path.join('hasil', nama), { flags: u.searchParams.has('tambah') ? 'a' : 'w' });
    q.pipe(w).on('finish', () => r.end('ok')); return;
  }
  const f = path.join(akar, decodeURIComponent(u.pathname));
  if (!f.startsWith(akar + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': tipe[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
```

### film.js (contoh; isi bagian ini per video)

```js
import * as THREE from 'three';
export const LEBAR = 1080, TINGGI = 1920, FPS = 30;
export const ADEGAN = [{ id: 'buka', lama: 3 }, { id: 'isi', lama: 5 }];
export async function siap() {
  await document.fonts.ready;                       // muat huruf, gambar, tekstur di sini
  const kanvas3d = new OffscreenCanvas(LEBAR, TINGGI);
  const r = new THREE.WebGLRenderer({ canvas: kanvas3d, antialias: true, preserveDrawingBuffer: true });
  r.setSize(LEBAR, TINGGI, false);
  const s = new THREE.Scene(); s.background = new THREE.Color('#1c1410');
  const k = new THREE.PerspectiveCamera(40, LEBAR / TINGGI, 0.1, 100); k.position.z = 6;
  s.add(new THREE.HemisphereLight('#ffe8cc', '#40200f', 2)); const l = new THREE.DirectionalLight('#fff', 3); l.position.set(3, 4, 5); s.add(l);
  const kubus = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshStandardMaterial({ color: '#d97757' })); s.add(kubus);
  // i = nomor adegan, t = detik di dalam adegan, T = detik sejak awal video
  return function gambar(x, i, t, T) {
    kubus.rotation.set(T * 0.6, T, 0);
    r.render(s, k); x.drawImage(kanvas3d, 0, 0);
    x.fillStyle = '#fff'; x.font = '700 72px sans-serif'; x.textAlign = 'center'; x.fillText(ADEGAN[i].id, LEBAR / 2, 1500);
  };
}
```

### render.html (biasanya tidak perlu diubah)

```html
<!doctype html><meta charset="utf-8"><title>Render</title><pre id="l"></pre>
<script type="importmap">{"imports":{"three":"./node_modules/three/build/three.module.js"}}</script>
<script type="module">
const q = new URLSearchParams(location.search);
const kirim = (n, b) => fetch('/simpan?nama=' + n, { method: 'POST', body: b });
const log = s => { l.textContent += s + '\n'; return fetch('/simpan?nama=log.txt&tambah', { method: 'POST', body: s + '\n' }); };
try {
  const { LEBAR, TINGGI, FPS, ADEGAN, siap } = await import('./film.js');
  const { Muxer, ArrayBufferTarget } = await import('./node_modules/mp4-muxer/build/mp4-muxer.mjs');
  if (q.has('waktu')) (await (await fetch('/hasil/' + q.get('waktu'))).json()).forEach((d, i) => ADEGAN[i].lama = d);
  const awal = []; let total = 0; for (const a of ADEGAN) { awal.push(total); total += a.lama; }
  const c = new OffscreenCanvas(LEBAR, TINGGI), x = c.getContext('2d'), gambar = await siap();
  // draf: dua pertiga ukuran, 6 bingkai per detik
  const K = q.has('draf') ? 1.5 : 1, L2 = 2 * Math.round(LEBAR / K / 2), T2 = 2 * Math.round(TINGGI / K / 2), F2 = K > 1 ? FPS / 5 : FPS, keluar = K > 1 ? new OffscreenCanvas(L2, T2) : c, y = K > 1 && keluar.getContext('2d');
  const lukis = T => { let i = ADEGAN.length - 1; while (i && T < awal[i] - 1e-6) i--; x.save(); x.clearRect(0, 0, LEBAR, TINGGI); gambar(x, i, T - awal[i], T); x.restore(); };
  if (q.has('foto')) for (const T of q.get('foto').split(',').map(Number)) { lukis(T); await kirim(`foto_${T.toFixed(1)}.png`, await c.convertToBlob()); }
  if (q.has('video')) {
    const dasar = { width: L2, height: T2, bitrate: K > 1 ? 2e6 : 8e6, framerate: F2 }; let cfg, codec;
    for (const [cd, nm, extra] of [['avc1.640033', 'avc', { avc: { format: 'avc' } }], ['avc1.42e033', 'avc', { avc: { format: 'avc' } }], ['vp09.00.41.08', 'vp9', {}]]) {
      const z = { ...dasar, ...extra, codec: cd }; if ((await VideoEncoder.isConfigSupported(z)).supported) { cfg = z; codec = nm; break; } }
    if (!cfg) throw new Error('tidak ada encoder yang didukung');
    await log('encoder ' + cfg.codec);
    const target = new ArrayBufferTarget(), M = new Muxer({ target, video: { codec, width: L2, height: T2, frameRate: F2 }, fastStart: 'in-memory' }); let galat;
    const E = new VideoEncoder({ output: (b, m) => M.addVideoChunk(b, m), error: e => { galat = e; } }); E.configure(cfg);
    const N = Math.round(total * F2);
    for (let n = 0; n < N; n++) {
      lukis(n / F2); if (y) y.drawImage(c, 0, 0, L2, T2); const v = new VideoFrame(keluar, { timestamp: n / F2 * 1e6, duration: 1e6 / F2 });
      E.encode(v, { keyFrame: n % (2 * F2) === 0 }); v.close();
      while (E.encodeQueueSize > 8) await new Promise(r => setTimeout(r, 1));
      if (galat) throw galat; if (n % 300 === 0) await log(`frame ${n}/${N}`);
    }
    await E.flush(); M.finalize(); await kirim(q.get('video') + '.mp4', target.buffer);
  }
  await log('SELESAI ' + total.toFixed(1) + ' detik');
} catch (e) { await log('GALAT ' + (e.stack || e)); }
</script>
```

## Menjalankan

1. Jalankan `node server.mjs` di latar belakang.
2. Kosongkan `hasil/log.txt`, lalu buka alamatnya di Chrome tanpa jendela: `chrome --headless=new --user-data-dir=FOLDER_SEMENTARA "ALAMAT"`
   - foto cek: `http://127.0.0.1:8765/render.html?foto=0.5,1.5,4`
   - draf ringan (dua pertiga ukuran, 6 bingkai per detik): `.../render.html?video=draf_1&draf`
   - video dengan durasi dari `film.js`: `.../render.html?video=video_bisu`
   - video mengikuti suara: `.../render.html?waktu=waktu.json&video=video_bisu`
3. Pantau `hasil/log.txt` sampai muncul `SELESAI` atau `GALAT`. Setelah itu tutup hanya Chrome dan server yang kamu nyalakan sendiri.
4. Gabungkan suara:

```
ffmpeg -i hasil/video_bisu.mp4 -i hasil/narasi.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart hasil/NAMA_VIDEO.mp4
```

Kalau WebGL gagal di mode tanpa jendela, buka alamat yang sama di Chrome biasa. Kalau FFmpeg tidak ada di PATH, VoiceStudio (bila terpasang) membawa salinannya sendiri di folder `imageio_ffmpeg/binaries`.

Video disusun di memori. Untuk video beberapa menit masih aman; kalau jauh lebih panjang, render per bagian lalu sambung dengan FFmpeg.

## Setelah selesai

Catat di `CATATAN.md` dalam folder video: yang gampang, yang ribet, dan pola yang layak dipakai lagi. Kalau pola yang sama sudah muncul di dua video, usulkan masuk ke skill ini.