// Alat bersama semua adegan. Semua gerak dihitung dari detik rekaman suara, tanpa keadaan antarbingkai.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import WAKTU from './waktu.json';
import { ISI, JUDUL, W } from './tema';

export const FPS = 30, AWAL = 0.5; // sama dengan alat/umum.mjs
type Waktu = { bingkai: number; suara: number; kata: [string, number, number][] };
export const waktu = (id: string) => { const w = (WAKTU as unknown as Record<string, Waktu>)[id]; if (!w) throw Error(`Adegan "${id}" tidak ada di waktu.json; jalankan node alat/waktu.mjs`); return w; };
const polos = (s: string) => s.toLowerCase().replace(/[^\p{L}\d]+/gu, '');
/** Detik saat sebuah kata (atau frasa) naskah mulai diucapkan. ke = kemunculan ke berapa. Ikut berubah bila rekaman diganti. */
export const saat = (id: string, frasa: string, ke = 1) => {
  const k = waktu(id).kata, f = frasa.split(/\s+/).map(polos); let n = 0;
  for (let i = 0; i <= k.length - f.length; i++) if (f.every((x, j) => polos(k[i + j][0]) === x) && ++n === ke) return k[i][1];
  throw Error(`Adegan "${id}": "${frasa}" (ke-${ke}) tidak ada di naskah`);
};
/** Detik di rekaman suara; negatif sebelum suara mulai. */
export const useDetik = () => useCurrentFrame() / FPS - AWAL;

export const E = {
  linear: (t: number) => t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t: number) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2),
};
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
/** Kemajuan 0..1 dari detik a sampai b. */
export const seg = (t: number, a: number, b: number, e: (x: number) => number = E.linear) => e(Math.min(1, Math.max(0, (t - a) / (b - a))));
/** Acak yang tetap: sama di setiap bingkai dan setiap render. */
export const acak = (i: number, garam = 0) => { const x = Math.sin(i * 12.9898 + garam * 78.233 + 1.3) * 43758.5453; return x - Math.floor(x); };
export const muncul = (t: number, a: number, lama = 0.45, dy = 22): React.CSSProperties => { const p = seg(t, a, a + lama, E.outCubic); return { opacity: p, transform: `translateY(${(1 - p) * dy}px)` }; };

/** Diisi Film: label babak di sudut, dan tepi mana yang tidak memudar karena ada peralihan atau sambungan mulus. */
export const Konteks = React.createContext<{ label?: string; labelMulai?: number; tanpaMasuk?: boolean; tanpaKeluar?: boolean; poles?: boolean }>({}); // poles = latar digambar kosmetik.tsx
export type Bunyi = { t: number; src: string; vol: number; lama?: number }; // t = detik rekaman; src = berkas di public/sfx
export const Latar: React.FC = () => React.useContext(Konteks).poles ? null : <AbsoluteFill style={{ background: `radial-gradient(900px 620px at 100% 0%, ${W.aksen}1A, transparent 70%), ${W.latar}` }} />;
export const Adegan: React.FC<{ id: string; bunyi?: Bunyi[]; children: React.ReactNode }> = ({ id, bunyi = [], children }) => {
  const f = useCurrentFrame(), { durationInFrames: d } = useVideoConfig(), k = React.useContext(Konteks);
  const o = (k.tanpaMasuk ? 1 : interpolate(f, [0, 9], [0, 1], { extrapolateRight: 'clamp' })) * (k.tanpaKeluar ? 1 : interpolate(f, [d - 9, d - 1], [1, 0], { extrapolateLeft: 'clamp' }));
  return (
    <AbsoluteFill style={{ background: k.poles ? undefined : W.latar, overflow: 'hidden' }}>
      <Latar />
      <AbsoluteFill style={{ opacity: o, fontFamily: ISI, color: W.teks }}>{children}</AbsoluteFill>
      {k.label && f >= (k.labelMulai ?? 0) && <div style={{ position: 'absolute', left: 100, top: 26, fontFamily: JUDUL, fontWeight: 600, fontSize: 32, lineHeight: '40px', color: W.redup }}>{k.label}</div>}
      <Sequence from={Math.round(AWAL * FPS)}><Audio src={staticFile(`suara/${id}.wav`)} /></Sequence>
      {bunyi.map((x, i) => <Sequence key={i} from={Math.max(0, Math.round((x.t + AWAL) * FPS))} durationInFrames={x.lama ? Math.round(x.lama * FPS) : undefined}><Audio src={staticFile(`sfx/${x.src}`)} volume={x.vol} /></Sequence>)}
    </AbsoluteFill>
  );
};
