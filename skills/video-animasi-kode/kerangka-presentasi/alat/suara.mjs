// node alat/suara.mjs [id,id]  -> suara tiap adegan dari contoh rekaman, ditranskrip ulang, dicocokkan dengan naskah, diulang bila salah.
// Hasil: suara/mentah/<id>.wav, suara/mentah/<id>_kata.json, suara/tinjauan.json. Adegan yang naskahnya tidak berubah dilewati.
// CADANGAN: skrip ini untuk VoiceStudio. Untuk rekaman asli, taruh sendiri suara/mentah/<id>.wav lalu jalankan dengan TRANSKRIP=1.
import fs from 'node:fs'; import http from 'node:http'; import { NARASI, baca, beda, kataBaku, lisan, pcm } from './umum.mjs';
const C = baca('suara.json'), M = 'suara/mentah', KAT = 'suara/tinjauan.json', T = baca(KAT, {}), hanya = (process.argv[2] || '').split(',').filter(Boolean), saja = process.env.TRANSKRIP === '1';
fs.mkdirSync(M + '/percobaan', { recursive: true });
// http biasa, bukan fetch: fetch memutus sendiri permintaan yang lebih dari 5 menit.
const kirim = async (jalur, F) => { const R = new Request(C.api, { method: 'POST', body: F }), isi = Buffer.from(await R.arrayBuffer()); return new Promise((ya, tidak) => { const q = http.request(C.api + jalur, { method: 'POST', headers: { 'content-type': R.headers.get('content-type'), 'content-length': isi.length } }, s => { const b = []; s.on('data', d => b.push(d)); s.on('error', tidak); s.on('end', () => (s.statusCode === 200 ? ya(Buffer.concat(b)) : tidak(Error(s.statusCode + ' ' + Buffer.concat(b).toString().slice(0, 300))))); }); q.on('error', tidak); q.end(isi); }); };
const buat = async (teks, benih, f) => { const F = new FormData(); for (const [k, v] of Object.entries({ text: teks, language: C.bahasa, num_step: C.langkah, seed: benih, engine: C.mesin, speed: 1, ref_text: C.teksRekaman })) F.set(k, String(v)); F.set('ref_audio', new Blob([fs.readFileSync(C.rekaman)], { type: 'audio/wav' }), 'contoh.wav'); fs.writeFileSync(f, await kirim('/generate', F)); };
const dengar = async f => { const F = new FormData(); F.set('file', new Blob([fs.readFileSync(f)]), 'a.wav'); F.set('language', C.kodeBahasa); F.set('model', 'whisper-1'); F.set('response_format', 'verbose_json'); F.append('timestamp_granularities[]', 'word'); const j = JSON.parse(await kirim('/v1/audio/transcriptions', F)); fs.writeFileSync(f.replace(/\.wav$/, '_kata.json'), JSON.stringify(j.words || [])); return (j.text || '').trim(); };
const ANGKA = new Set('nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas belas puluh ratus ribu juta miliar seribu seratus koma'.split(' '));
async function tinjau(n, f) {
  const terdengar = await dengar(f), a = kataBaku(n.teks), b = kataBaku(terdengar), g = beda(a, b), x = pcm(f), detik = x.length / 24000, laju = Math.round((a.length / detik) * 60), salah = [], cek = [], num = z => z.filter(w => ANGKA.has(w)).join(' ');
  if (!terdengar) salah.push('transkrip kosong'); if (num(a) !== num(b)) salah.push('angka berbeda'); if (g.some(q => !q.b.length)) salah.push('kata hilang');
  const p = g.reduce((s, q) => s + Math.max(q.a.length, q.b.length), 0) / a.length; if (p > 0.1) salah.push(`kata berbeda ${Math.round(p * 100)}%`); else if (g.length) cek.push('kata perlu didengar');
  if (laju > 175 || laju < 85) cek.push(`tempo ${laju} kata/menit`); let klip = 0; for (const v of x) if (Math.abs(v) > 0.995) klip++; if (klip > 5) cek.push('suara pecah');
  return { detik: +detik.toFixed(2), laju, beda: g.map(q => `${q.a.join(' ') || '(tambahan)'} → ${q.b.join(' ') || '(hilang)'}`), terdengar, salah, cek };
}
const nilai = r => r.salah.length * 100 + r.beda.length * 5 + r.cek.length;
for (const n of NARASI.filter(n => n.teks && (!hanya.length || hanya.includes(n.id)))) {
  const ucap = lisan(n.teks), jadi = `${M}/${n.id}.wav`, t0 = Date.now();
  if (saja) { if (!fs.existsSync(jadi)) { console.log('BELUM ADA', jadi); continue; } T[n.id] = { ...(await tinjau(n, jadi)), ucap, benih: 'rekaman' }; }
  else {
    if (T[n.id]?.ucap === ucap && T[n.id]?.rekaman === C.rekaman && fs.existsSync(jadi)) continue;
    const P = []; for (const benih of C.benih) { const f = `${M}/percobaan/${n.id}_${benih}.wav`; await buat(ucap, benih, f); P.push({ ...(await tinjau(n, f)), benih }); if (!nilai(P.at(-1))) break; if (P.length === 2 && P[0].beda.length && P[0].beda.join() === P[1].beda.join()) break; } // salah yang sama dua kali = masalah ejaan, bukan benih
    const r = P.reduce((x, y) => (nilai(y) < nilai(x) ? y : x)); for (const e of ['.wav', '_kata.json']) fs.copyFileSync(`${M}/percobaan/${n.id}_${r.benih}${e}`, `${M}/${n.id}${e}`); T[n.id] = { ...r, percobaan: P.length, ucap, rekaman: C.rekaman };
  }
  const r = T[n.id]; fs.writeFileSync(KAT, JSON.stringify(T, null, 1)); console.log(r.salah.length ? 'SALAH ' : r.cek.length ? 'DENGAR' : 'lolos ', n.id, r.detik + ' dtk', r.laju + ' kpm', `proses ${Math.round((Date.now() - t0) / 1000)} dtk`, [...r.salah, ...r.cek].join('; '), r.beda.join(' | '));
}
console.log('SELESAI');
