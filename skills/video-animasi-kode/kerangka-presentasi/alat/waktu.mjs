// node alat/waktu.mjs  -> public/suara/<id>.wav (ujung sunyi dibuang, keras disamakan) + src/waktu.json (lama adegan dan detik tiap kata naskah)
// Adegan tanpa rekaman memakai perkiraan 115 kata per menit dan suara sunyi, jadi gambar bisa dicoba sebelum suara siap.
import fs from 'node:fs'; import { FPS, AWAL, AKHIR, NARASI, baca, kataBaku, pcm, selaras, tulisWav } from './umum.mjs';
const HZ = 24000, O = {}; let kira = [], t = 0; fs.mkdirSync('public/suara', { recursive: true });
for (const n of NARASI) {
  const token = (n.teks || '').split(/\s+/).filter(Boolean), f = `suara/mentah/${n.id}.wav`; let x, kata;
  if (n.teks && fs.existsSync(f)) {
    const y = pcm(f, HZ), a = y.findIndex(v => Math.abs(v) > 0.01), z = y.findLastIndex(v => Math.abs(v) > 0.01), m = Math.max(0, a - 0.05 * HZ), geser = m / HZ; if (a < 0) throw Error(f + ' sunyi');
    x = y.slice(m, z + 0.1 * HZ); let s = 0, k = 0, p = 0; for (const v of x) { const u = Math.abs(v); if (u > 0.01) { s += v * v; k++; } if (u > p) p = u; } const g = Math.min(0.1 / Math.sqrt(s / k), 0.89 / p); x = x.map(v => v * g);
    // Selaraskan kata naskah dengan kata transkrip, supaya salah ejaan transkrip tidak menghilangkan waktunya.
    const K = baca(f.replace(/\.wav$/, '_kata.json'), []); if (!K.length) throw Error(`${n.id}: belum ada waktu kata; jalankan TRANSKRIP=1 node alat/suara.mjs ${n.id}`);
    const A = token.flatMap((w, i) => kataBaku(w).map(w => ({ w, i }))), B = K.flatMap((q, j) => kataBaku(q.word).map(w => ({ w, j }))), awal = [], akhir = [];
    for (const [i, j] of selaras(A.map(q => q.w), B.map(q => q.w))) if (i !== null && j !== null) { const k = A[i].i, q = K[B[j].j]; awal[k] ??= q.start - geser; akhir[k] = q.end - geser; }
    kata = token.map((w, i) => { if (awal[i] !== undefined) return [w, awal[i], akhir[i]]; let l = i - 1, r = i + 1; while (l >= 0 && awal[l] === undefined) l--; while (r < token.length && awal[r] === undefined) r++; const p = l < 0 ? 0 : akhir[l], q = r >= token.length ? x.length / HZ : awal[r]; return [w, p + ((q - p) * (i - l - 1)) / (r - l - 1), p + ((q - p) * (i - l)) / (r - l - 1)]; });
  } else {
    const d = n.lama ?? Math.max(1.5, (kataBaku(n.teks || '').length / 115) * 60); if (n.teks) kira.push(n.id); x = new Float32Array(Math.round(d * HZ)); kata = token.map((w, i) => [w, (d * i) / token.length, (d * (i + 1)) / token.length]);
  }
  tulisWav(`public/suara/${n.id}.wav`, x, HZ); const suara = x.length / HZ; O[n.id] = { bingkai: Math.round((suara + AWAL + AKHIR) * FPS), suara: +suara.toFixed(3), kata: kata.map(([w, a, b]) => [w, +Math.max(0, a).toFixed(2), +b.toFixed(2)]) }; t += O[n.id].bingkai / FPS;
}
fs.writeFileSync('src/waktu.json', JSON.stringify(O)); console.log(`${NARASI.length} adegan, ${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')} di luar kartu babak`, kira.length ? `| MASIH PERKIRAAN: ${kira.join(' ')}` : '| semua memakai rekaman');
