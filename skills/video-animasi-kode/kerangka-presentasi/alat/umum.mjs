// Fungsi bersama: mencari FFmpeg dan Chrome, membaca dan menulis WAV, angka menjadi kata, penyelarasan kata.
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync, execFileSync } from 'node:child_process';
export const FPS = 30, AWAL = 0.5, AKHIR = 1.5; // jeda sebelum dan sesudah suara di tiap adegan; sama dengan src/dasar.tsx
export const baca = (f, kosong) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : kosong);
export const NARASI = baca('narasi.json', []), UCAPAN = baca('ucapan.json', []);

/** FFmpeg lengkap (perlu zscale, tile, loudnorm). Bawaan Remotion tidak punya semuanya. Bisa dipaksa lewat FFMPEG=... */
export function ffmpeg() {
  const calon = [process.env.FFMPEG, 'ffmpeg'], akar = process.env.APPDATA && path.join(process.env.APPDATA, 'VoiceStudio/runtime');
  if (akar && fs.existsSync(akar)) for (const f of fs.globSync('{project/.venv/Lib/site-packages,.uv-cache/archive-v0/*}/imageio_ffmpeg/binaries/ffmpeg*', { cwd: akar })) calon.push(path.join(akar, f));
  for (const c of calon.filter(Boolean)) { const r = spawnSync(c, ['-hide_banner', '-filters'], { encoding: 'utf8' }); if (r.status === 0 && ['zscale', 'tile', 'loudnorm'].every(x => r.stdout.includes(` ${x} `))) return c; }
  throw Error('FFmpeg dengan zscale, tile, dan loudnorm tidak ditemukan. Isi variabel FFMPEG dengan lokasinya.');
}
export function chrome() {
  const c = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(x => x && fs.existsSync(x));
  if (!c) throw Error('Chrome tidak ditemukan. Isi variabel CHROME dengan lokasinya.'); return c;
}
/** Audio apa pun -> mono Float32. */
export const pcm = (f, hz = 24000) => { const b = execFileSync(ffmpeg(), ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(hz), '-f', 'f32le', '-'], { maxBuffer: 2 ** 30 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
export function tulisWav(f, x, hz = 24000) {
  const b = Buffer.alloc(44 + x.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(hz, 24); b.writeUInt32LE(hz * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2); fs.writeFileSync(f, b);
}

const D = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
export function angka(n) {
  if (n < 10) return D[n]; if (n === 10) return 'sepuluh'; if (n === 11) return 'sebelas'; if (n < 20) return D[n - 10] + ' belas';
  const s = (b, nama, satu) => { const a = Math.floor(n / b), r = n % b; return (a === 1 && satu ? satu : angka(a) + ' ' + nama) + (r ? ' ' + angka(r) : ''); };
  return n < 100 ? s(10, 'puluh') : n < 1000 ? s(100, 'ratus', 'seratus') : n < 1e6 ? s(1000, 'ribu', 'seribu') : n < 1e9 ? s(1e6, 'juta') : s(1e9, 'miliar');
}
const lolos = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), utuh = (s, g) => new RegExp(`(?<![\\p{L}\\d])${lolos(s)}(?![\\p{L}\\d])`, g + 'u');
const bilangan = s => s.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d+),(\d+)/g, (_, a, b) => angka(+a) + ' koma ' + [...b].map(d => D[+d]).join(' ')).replace(/%/g, ' persen').replace(/\d+/g, d => ' ' + angka(+d) + ' ');
/** Naskah tulis -> naskah ucap: istilah dari ucapan.json, lalu angka. */
export const lisan = s => bilangan(UCAPAN.reduce((q, u) => q.replace(utuh(u.tulis, 'g'), u.ucap), s)).replace(/ +/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim();
/** Kata baku untuk membandingkan naskah dengan transkrip; ejaan yang bunyinya sama disamakan. */
export const kataBaku = s => bilangan(UCAPAN.reduce((q, u) => [u.tulis, ...(u.terdengar || [])].reduce((z, a) => z.replace(utuh(a, 'gi'), u.ucap), q), s)).toLowerCase().replace(/[^\p{L}\d ]+/gu, ' ').split(/\s+/).filter(Boolean);
/** Pasangan indeks [i|null, j|null] dengan jarak edit terkecil. */
export function selaras(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
  const o = []; let i = a.length, j = b.length;
  while (i || j) { if (i && j && d[i][j] === d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])) o.unshift([--i, --j]); else if (i && d[i][j] === d[i - 1][j] + 1) o.unshift([--i, null]); else o.unshift([null, --j]); }
  return o;
}
/** Beda kata; kelompok yang hanya berbeda spasi ("ke mana" dan "kemana") tidak dihitung. */
export function beda(a, b) { const o = []; let g = null; for (const [i, j] of [...selaras(a, b), [-1, -1]]) { if (i === -1 || (i !== null && j !== null && a[i] === b[j])) { if (g && g.a.join('') !== g.b.join('')) o.push(g); g = null; } else { g ||= { a: [], b: [] }; if (i !== null) g.a.push(a[i]); if (j !== null) g.b.push(b[j]); } } return o; }
