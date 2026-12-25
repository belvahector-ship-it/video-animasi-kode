// node alat/gabung.mjs NAMA.mp4 [hp]  -> potongan + suara menjadi satu video; "hp" juga membuat NAMA_720p.mp4
// Warna: potongan disimpan sebagai bt601 rentang penuh; di sini diubah ke bt709 rentang terbatas menurut label berkasnya. Jangan menyetel colorSpace di render.mjs: di Remotion 4.0.484 labelnya lalu tidak cocok dengan isinya. tinjau.mjs mengukur hasilnya.
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import { baca, ffmpeg } from './umum.mjs';
const [, , jadi, hp] = process.argv, D = 'out/potong', FF = ffmpeg(); if (!jadi?.endsWith('.mp4')) throw Error('Tulis nama hasil, misalnya: node alat/gabung.mjs presentasi.mp4'); if (fs.existsSync(jadi)) throw Error(jadi + ' sudah ada; pakai nama baru.');
const P = baca(D + '/daftar.json'), jalan = a => { const r = spawnSync(FF, ['-hide_banner', '-y', ...a], { encoding: 'utf8', maxBuffer: 1e8 }); if (r.status) throw Error(r.stderr.slice(-1500)); return r.stderr; };
fs.writeFileSync(D + '/daftar.txt', P.map(p => `file '${p.id}.mp4'`).join('\n'));
// loudnorm dua langkah; puncak -3 dB karena AAC menaikkan puncak setelah diatur.
const L = 'loudnorm=I=-16:TP=-3:LRA=11', u = JSON.parse(jalan(['-i', D + '/suara.wav', '-af', L + ':print_format=json', '-f', 'null', '-']).match(/\{[^{}]*"input_i"[^{}]*\}/)[0]), sunyi = !isFinite(+u.input_i);
const af = sunyi ? 'anull' : `${L}:measured_I=${u.input_i}:measured_TP=${u.input_tp}:measured_LRA=${u.input_lra}:measured_thresh=${u.input_thresh}:offset=${u.target_offset}`, warna = ['-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
jalan(['-f', 'concat', '-i', D + '/daftar.txt', '-i', D + '/suara.wav', '-map', '0:v', '-map', '1:a', '-vf', 'zscale=matrix=709:range=limited', '-af', af, '-r', '30', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', ...warna, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', jadi]);
const H = [jadi]; if (hp) { H.push(jadi.replace(/\.mp4$/, '_720p.mp4')); jalan(['-i', jadi, '-vf', 'scale=1280:720', '-c:v', 'libx264', '-crf', '24', '-preset', 'veryfast', ...warna, '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', H[1]]); }
console.log(H.map(f => `${f} ${(fs.statSync(f).size / 2 ** 20).toFixed(1)} MiB`).join('\n'), sunyi ? '\nPERHATIAN: suara kosong' : '');
