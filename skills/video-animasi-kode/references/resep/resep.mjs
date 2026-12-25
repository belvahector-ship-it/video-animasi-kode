// node resep.mjs cari fungsi=proses nada=P energi=1-3 tanpa=G,B siklus   -> resep yang cocok (kata bebas dicari di nama dan makna)
// node resep.mjs lihat doc-park-left-pill-deal                           -> satu resep dan letak kartunya
// node resep.mjs cek latar=terang blur-slide speed-ramp-freeze:B ...   -> periksa resep satu video menurut urutan adegan; ":B" = gaya B
import fs from 'node:fs';
const R = []; let kat = '';
for (const l of fs.readFileSync(new URL('./indeks.md', import.meta.url), 'utf8').split(/\r?\n/)) {
  if (l.startsWith('## ')) kat = l.slice(3).trim();
  const k = l.split('|').slice(1, -1).map(s => s.trim());
  if (!kat || k.length !== 8 || k[0] === 'resep' || k[0].startsWith('---')) continue;
  const pisah = s => (s === '-' ? [] : s.split(','));
  R.push({ id: k[0], kat, fungsi: pisah(k[1]), nada: k[2], e: +k[3], dtk: +k[4], syarat: pisah(k[5]), makna: k[6], hindari: pisah(k[7]) });
}
const cari = id => R.find(r => r.id === id), punya = (r, s) => r.syarat.includes(s);
const baris = r => `${r.id} | ${r.kat} | ${r.fungsi} | ${r.nada} | E${r.e} | ${r.dtk || '-'} dtk | ${r.syarat.join(',') || '-'} | ${r.makna}${r.hindari.length ? ' | hindari: ' + r.hindari : ''}`;
const [perintah, ...arg] = process.argv.slice(2), opsi = {}, kata = [];
for (const a of arg) { const m = a.match(/^(\w+)=(.*)$/); if (m) opsi[m[1]] = m[2]; else kata.push(a); }
const gagal = s => { console.error(s); process.exit(2); };
const kenal = (boleh) => { for (const k of Object.keys(opsi)) if (!boleh.includes(k)) gagal(`Pilihan "${k}" tidak dikenal. Yang ada: ${boleh.join(', ')}`); };

if (perintah === 'cari') {
  kenal(['fungsi', 'nada', 'energi', 'tanpa', 'kategori']);
  const [a, b = a] = (opsi.energi ?? '0-5').split('-').map(Number), tanpa = (opsi.tanpa ?? '').split(',').filter(Boolean);
  const h = R.filter(r => (!opsi.fungsi || opsi.fungsi.split(',').some(f => r.fungsi.includes(f))) && (!opsi.nada || [...opsi.nada].some(n => r.nada.includes(n))) && (!opsi.kategori || r.kat === opsi.kategori)
    && r.e >= a && r.e <= b && !tanpa.some(t => punya(r, t)) && kata.every(k => (r.id + ' ' + r.makna).toLowerCase().includes(k.toLowerCase())));
  h.forEach(r => console.log(baris(r))); console.log(`${h.length} dari ${R.length} resep`);
} else if (perintah === 'lihat') {
  for (const id of kata) { const r = cari(id) ?? gagal(`Resep "${id}" tidak ada`); console.log(baris(r) + `\nkartu: references/shots/${r.kat}/${r.id}.md di skill video-shotcraft (kode contohnya disebut di akhir kartu)`); }
} else if (perintah === 'cek') {
  kenal(['latar']); if (!kata.length) gagal('Tulis resep menurut urutan adegan.');
  if (opsi.latar && !['terang', 'gelap'].includes(opsi.latar)) gagal('latar harus terang atau gelap');
  const V = kata.map((k, i) => { const [id, gaya = ''] = k.split(':'); return { ...(cari(id) ?? gagal(`Resep "${id}" tidak ada`)), gaya, n: i + 1 }; }), M = [], C = [];
  const larang = (a, b, t) => a.hindari.includes(t + b.id) || b.hindari.includes(t + a.id), unik = [...new Map(V.map(v => [v.id, v])).values()];
  for (let i = 0; i < unik.length; i++) for (let j = i + 1; j < unik.length; j++) if (larang(unik[i], unik[j], '')) M.push(`${unik[i].id} dan ${unik[j].id} jangan dalam satu video`);
  for (let i = 1; i < V.length; i++) if (V[i].id !== V[i - 1].id && larang(V[i - 1], V[i], '~')) M.push(`adegan ${i} dan ${i + 1}: ${V[i - 1].id} jangan bersebelahan dengan ${V[i].id}`);
  const BOLEH_ULANG = ['blur-slide', 'paper-title-card', 'title-demote-to-label', 'shot-transitions', 'bottom-push-stack-wipe', 'line-boil', 'gradient-transition', 'marker-underline-title'];
  for (const u of unik) { const n = V.filter(v => v.id === u.id), maks = +(u.syarat.find(s => /^\dx$/.test(s)) ?? '9')[0]; if (n.length > maks) M.push(`${u.id} dipakai ${n.length} kali, batasnya ${maks}`); else if (!BOLEH_ULANG.includes(u.id) && new Set(n.map(v => v.gaya)).size < n.length) M.push(`${u.id} dipakai berulang dengan gaya yang sama; satu gerak utama cukup sekali`); }
  const E5 = V.filter(v => v.e === 5); if (E5.length > 3) M.push(`${E5.length} adegan berenergi 5, paling banyak 3`);
  const JUDUL = ['type-assembly-moves', 'type-entrance-moves', 'split-flap-title', 'document-typewriter-reveal'].filter(j => V.some(v => v.id === j)); if (JUDUL.length > 2) M.push(`terlalu banyak cara masuk judul yang mencolok: ${JUDUL.join(', ')}; paling banyak 2`);
  const I = V.filter(v => v.e > 0); for (let i = 2; i < I.length; i++) if (I[i].e >= 4 && I[i - 1].e >= 4 && I[i - 2].e >= 4 && !(I[i - 3]?.e >= 4)) C.push(`sejak adegan ${I[i - 2].n} ada tiga adegan ramai berturut-turut; sisipkan jeda tenang, misalnya paper-title-card`);
  if (I.length > 3 && I.every(v => v.e === I[0].e)) C.push('energi semua adegan sama; terasa datar');
  if (opsi.latar === 'terang') for (const v of V) if (punya(v, 'G')) C.push(`adegan ${v.n}: ${v.id} butuh latar gelap; siapkan peralihan atau ganti`);
  if (opsi.latar === 'gelap') for (const v of V) if (punya(v, 'T')) C.push(`adegan ${v.n}: ${v.id} dirancang untuk latar terang; warnanya perlu disusun ulang`);
  if (!opsi.latar && V.some(v => punya(v, 'G')) && V.some(v => punya(v, 'T'))) C.push('ada resep latar gelap dan latar terang; isi latar=terang atau latar=gelap');
  const bunyi = unik.filter(v => punya(v, 'B')).map(v => v.id); if (bunyi.length) C.push(`wajib ada bunyi yang tepat bingkai: ${bunyi.join(', ')}`);
  console.log('energi: ' + V.map(v => v.e).join(' ')); if (M.length) console.log('UBAH:\n- ' + M.join('\n- ')); if (C.length) console.log('PERHATIKAN:\n- ' + C.join('\n- ')); if (!M.length && !C.length) console.log('Tidak ada bentrokan tercatat.');
  process.exitCode = M.length ? 1 : 0;
} else gagal('Perintah: cari, lihat, cek. Contohnya di awal berkas ini.');
