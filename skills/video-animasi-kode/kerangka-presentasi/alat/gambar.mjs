// node alat/gambar.mjs [id[:detik,detik]] ...  -> out/gambar/<id>_<detik>.jpg dan satu lembar kontak out/gambar/lembar.jpg
// Tanpa detik: awal, 1/3, 2/3, dan akhir. Tanpa argumen: semua adegan. Detik = detik rekaman suara. "Film:12.5" = detik film.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { bundle } from '@remotion/bundler'; import { getCompositions, openBrowser, renderStill } from '@remotion/renderer'; import { AWAL, FPS, NARASI, chrome, ffmpeg } from './umum.mjs';
const o = { browserExecutable: chrome(), chromeMode: 'chrome-for-testing' }, serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') }), b = await openBrowser('chrome', o), S = await getCompositions(serveUrl, { puppeteerInstance: b, ...o });
const arg = process.argv.slice(2), K = (arg.length ? arg : NARASI.map(n => n.id)).flatMap(a => {
  const [id, w] = a.split(':'), film = id === 'Film', k = S.find(c => c.id === (film ? id : 'adegan-' + id)); if (!k) throw Error('tidak ada adegan ' + id); const d = k.durationInFrames, g = film ? 0 : AWAL;
  return (w ? w.split(',').map(Number) : [0.4, d / FPS / 3 - g, (d / FPS) * 2 / 3 - g, d / FPS - g - 0.6]).map(t => ({ k, frame: Math.max(0, Math.min(d - 1, Math.round((t + g) * FPS))), f: `out/gambar/${id}_${t.toFixed(1)}.jpg` })); });
fs.mkdirSync('out/gambar', { recursive: true }); let n = 0;
const jalan = async () => { while (n < K.length) { const j = K[n++]; await renderStill({ composition: j.k, inputProps: j.k.props, serveUrl, output: j.f, frame: j.frame, imageFormat: 'jpeg', jpegQuality: 85, scale: 0.5, puppeteerInstance: b, overwrite: true, ...o }); } };
await Promise.all([jalan(), jalan(), jalan()]); await b.close({ silent: true });
fs.writeFileSync('out/gambar/daftar.txt', K.map(j => `file '${path.basename(j.f)}'\nduration 1`).join('\n')); const kol = K.length > 2 ? 4 : K.length;
execFileSync(ffmpeg(), ['-y', '-v', 'error', '-f', 'concat', '-i', 'out/gambar/daftar.txt', '-vf', `fps=1,scale=640:-2,tile=${kol}x${Math.ceil(K.length / kol)}:padding=6:color=white`, '-frames:v', '1', '-update', '1', 'out/gambar/lembar.jpg']);
console.log(K.length, 'gambar -> out/gambar/lembar.jpg; urutan:', K.map(j => path.basename(j.f, '.jpg')).join(' ')); process.exit(0);
