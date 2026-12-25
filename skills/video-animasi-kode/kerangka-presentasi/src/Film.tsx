// Susunan film: adegan sesuai urutan narasi.json, kartu judul di awal tiap babak, dan peralihan antarbabak.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import NARASI from '../narasi.json';
import { ADEGAN, BABAK, SAMBUNG } from './adegan';
import { E, Konteks, Latar, lerp, seg, waktu } from './dasar';
import { JUDUL, W } from './tema';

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
const Kartu: React.FC<{ b: string }> = ({ b }) => {
  const f = useCurrentFrame(), a = LAMA[BABAK[b].masuk] + TAHAN, p = seg(f, a, a + SUSUT, E.inOutCubic);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - seg(f, a, a + 7) }}><Latar /></AbsoluteFill>
      <div style={{ position: 'absolute', left: lerp(p, 960, 100), top: lerp(p, 540, 46), transformOrigin: '0 50%', transform: `scale(${lerp(p, 1, 32 / 132)}) translate(${-(1 - p) * 50}%, -50%)`, fontFamily: JUDUL, fontWeight: 600, fontSize: 132, lineHeight: '165px', whiteSpace: 'nowrap', color: p > 0.5 ? W.redup : W.teks }}>{b} · {BABAK[b].judul}</div>
    </AbsoluteFill>
  );
};
const label = (b: string) => (b ? `${b} · ${BABAK[b].judul}` : undefined), mulus = (a?: Butir, b?: Butir) => !!a && !!b && SAMBUNG.includes(`${a.id}>${b.id}`);
/** Satu adegan sendirian, untuk pratinjau dan gambar cek. */
export const Satu: React.FC<{ id: string; babak: string }> = ({ id, babak }) => { const K = ADEGAN[id]; return <Konteks.Provider value={{ label: label(babak) }}><K /></Konteks.Provider>; };
export const Film: React.FC = () => (
  <AbsoluteFill style={{ background: W.latar }}>
    {[false, true].flatMap(kartu => BUTIR.map((b, i) => { if (b.kartu !== kartu) return null; const s = BUTIR[i - 1], l = BUTIR[i + 1], K = ADEGAN[b.id];
      return <Sequence key={b.id} name={b.id} from={b.mulai} durationInFrames={b.lama}><Bungkus i={i}>{kartu ? <Kartu b={b.babak} /> : <Konteks.Provider value={{ label: label(b.babak), labelMulai: s?.kartu ? SUSUT : 0, tanpaMasuk: mulus(s, b), tanpaKeluar: l?.kartu || mulus(b, l) }}><K /></Konteks.Provider>}</Bungkus></Sequence>; }))}
  </AbsoluteFill>
);
