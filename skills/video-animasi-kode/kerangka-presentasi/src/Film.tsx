// Susunan film: adegan sesuai urutan narasi.json, kartu judul di awal tiap babak, dan peralihan antarbabak.
import React from 'react';
import { AbsoluteFill, getInputProps, Sequence, useCurrentFrame } from 'remotion';
import NARASI from '../narasi.json';
import { ADEGAN, BABAK, SAMBUNG } from './adegan';
import { E, Konteks, Latar, lerp, seg, waktu } from './dasar';
import { BilahBab, Butiran, Dorong, Panggung, Pendar } from './kosmetik';
import * as TEMA from './tema';
const { JUDUL, W } = TEMA;
/** draf = pratinjau ringan dari alat/draf.mjs: tanpa kosmetik, narasi tertulis di bawah. */
const DRAF = !!(getInputProps() as { draf?: boolean }).draf, SUASANA = DRAF ? {} : TEMA.SUASANA;

type Naskah = { id: string; judul: string; babak?: string; teks?: string; lama?: number };
export const DAFTAR = (NARASI as Naskah[]).filter(n => ADEGAN[n.id]);
const LAMA = { pudar: 12, dorong: 30, kubus: 38, iris: 40 }, TAHAN = 30, SUSUT = 20; // kartu diam 1 detik, lalu mengecil menjadi label sudut
export type Butir = { id: string; kartu: boolean; mulai: number; lama: number; babak: string };
export const BUTIR: Butir[] = [];
{ let f = 0; DAFTAR.forEach((n, i) => {
    const b = n.babak ?? '';
    if (b && b !== (DAFTAR[i - 1]?.babak ?? '')) { const m = LAMA[BABAK[b].masuk]; if (i) f -= m; const lama = m + TAHAN + SUSUT; BUTIR.push({ id: 'kartu-' + b, kartu: true, mulai: f, lama, babak: b }); f += lama - SUSUT; }
    const lama = waktu(n.id).bingkai; BUTIR.push({ id: n.id, kartu: false, mulai: f, lama, babak: b }); f += lama;
  }); }
export const LAMA_FILM = Math.max(...BUTIR.map(b => b.mulai + b.lama));

const gaya = (jenis: keyof typeof LAMA, masuk: boolean, p: number): React.CSSProperties => {
  const q = E.inOutCubic(p);
  if (jenis === 'kubus') return { transform: `perspective(1400px) translateZ(-960px) rotateY(${-90 * q + (masuk ? 90 : 0)}deg) translateZ(960px)`, backfaceVisibility: 'hidden', filter: `brightness(${masuk ? 0.5 + 0.5 * q : 1 - 0.5 * q})` };
  if (jenis === 'dorong') { const u = E.outCubic(p); return { transform: `translateY(${masuk ? 1080 * (1 - u) : -1080 * u}px)` }; }
  if (!masuk) return {};
  return jenis === 'pudar' ? { opacity: p } : { clipPath: `circle(${lerp(q, 0, 1110)}px at 50% 50%)` };
};
const Bungkus: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame(), b = BUTIR[i], l = BUTIR[i + 1]; let g: React.CSSProperties = {};
  if (b.kartu) { const j = BABAK[b.babak].masuk; if (f < LAMA[j]) g = gaya(j, true, f / LAMA[j]); }
  else if (l?.kartu) { const j = BABAK[l.babak].masuk, u = f - (b.lama - LAMA[j]); if (u >= 0) g = gaya(j, false, u / LAMA[j]); }
  return <AbsoluteFill style={g}>{children}</AbsoluteFill>;
};
/** Kosmetik di sekeliling satu adegan. diam = tanpa dorongan kamera, untuk adegan yang menyambung mulus. */
const Poles: React.FC<{ b: string; mulai?: number; diam?: boolean; children: React.ReactNode }> = ({ b, mulai = 0, diam, children }) => {
  const s = SUASANA[b]; if (!s) return <>{children}</>;
  return <><Panggung s={s} mulai={mulai} /><Dorong jauh={diam ? 0 : undefined}><Pendar kuat={s.pendar}>{children}</Pendar></Dorong><Butiran /></>;
};
const URUT = [...new Set(BUTIR.map(b => b.babak).filter(Boolean))];
const Bilah: React.FC = () => {
  const f = useCurrentFrame(), rentang = URUT.map(b => { const x = BUTIR.filter(q => q.babak === b); return [x[0].mulai, Math.max(...x.map(q => q.mulai + q.lama))]; }), kini = rentang.filter(r => f >= r[0]).length - 1;
  return URUT.length < 2 || kini < 0 || !SUASANA[URUT[kini]] ? null : <BilahBab jumlah={URUT.length} kini={kini} p={seg(f, rentang[kini][0], rentang[kini][1])} aksen={W.aksen} />;
};
const Kartu: React.FC<{ b: string; mulai: number }> = ({ b, mulai }) => {
  const f = useCurrentFrame(), a = LAMA[BABAK[b].masuk] + TAHAN, p = seg(f, a, a + SUSUT, E.inOutCubic);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - seg(f, a, a + 7) }}>{SUASANA[b] ? <Panggung s={SUASANA[b]} mulai={mulai} /> : <Latar />}</AbsoluteFill>
      <div style={{ position: 'absolute', left: lerp(p, 960, 100), top: lerp(p, 540, 46), transformOrigin: '0 50%', transform: `scale(${lerp(p, 1, 32 / 132)}) translate(${-(1 - p) * 50}%, -50%)`, fontFamily: JUDUL, fontWeight: 600, fontSize: 132, lineHeight: '165px', whiteSpace: 'nowrap', color: p > 0.5 ? W.redup : W.teks }}>{b} · {BABAK[b].judul}</div>
    </AbsoluteFill>
  );
};
const label = (b: string) => (b ? `${b} · ${BABAK[b].judul}` : undefined), mulus = (a?: Butir, b?: Butir) => !!a && !!b && SAMBUNG.includes(`${a.id}>${b.id}`);
/** Satu adegan sendirian, untuk pratinjau dan gambar cek. */
export const Satu: React.FC<{ id: string; babak: string }> = ({ id, babak }) => { const K = ADEGAN[id]; return <Poles b={babak}><Konteks.Provider value={{ label: label(babak), poles: !!SUASANA[babak] }}><K /></Konteks.Provider></Poles>; };
const Catatan: React.FC = () => {
  const f = useCurrentFrame(), b = BUTIR.filter(q => !q.kartu && f >= q.mulai).at(-1), n = DAFTAR.find(q => q.id === b?.id);
  return n ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 40px', background: 'rgba(0,0,0,.78)', color: '#fff', fontFamily: 'sans-serif', fontSize: 34, lineHeight: 1.3 }}>DRAF · {n.id} · {n.teks || '(tanpa narasi)'}</div> : null;
};
export const Film: React.FC = () => (
  <AbsoluteFill style={{ background: W.latar }}>
    {[false, true].flatMap(kartu => BUTIR.map((b, i) => { if (b.kartu !== kartu) return null; const s = BUTIR[i - 1], l = BUTIR[i + 1], K = ADEGAN[b.id];
      return <Sequence key={b.id} name={b.id} from={b.mulai} durationInFrames={b.lama}><Bungkus i={i}>{kartu ? <Kartu b={b.babak} mulai={b.mulai} /> : <Poles b={b.babak} mulai={b.mulai} diam={mulus(s, b) || mulus(b, l)}><Konteks.Provider value={{ poles: !!SUASANA[b.babak], label: label(b.babak), labelMulai: s?.kartu ? SUSUT : 0, tanpaMasuk: mulus(s, b), tanpaKeluar: l?.kartu || mulus(b, l) }}><K /></Konteks.Provider></Poles>}</Bungkus></Sequence>; }))}
    <Bilah />
    {DRAF && <Catatan />}
  </AbsoluteFill>
);
