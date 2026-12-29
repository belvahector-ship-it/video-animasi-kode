// Lapisan kosmetik: dipasang di luar adegan, jadi kode adegan tidak berubah. Semua dihitung dari nomor bingkai.
// Urutan dari belakang: Panggung (cahaya, lantai, debu, tepi gelap) -> isi adegan + Pendar -> Butiran -> BilahBab.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

/** pendar: 0..1; pakai 0-0.2 untuk hasil yang lemah atau nol. lampu: dua warna cahaya latar. Jangan memakai warna yang punya arti di isi, misalnya hijau = naik. */
export type Suasana = { dasar: string; lampu: [string, string]; lantai?: boolean; pendar?: number };
const acak = (i: number, g = 0) => { const x = Math.sin(i * 12.9898 + g * 78.233 + 1.3) * 43758.5453; return x - Math.floor(x); };
const halus = (p: number) => { const q = Math.min(1, Math.max(0, p)); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };

/** Debu halus yang melayang dan berkelip, seperti terkena sorot lampu. Lebih terang di dekat kedua sumber cahaya, hampir hilang di tengah tempat teks. Letaknya di belakang isi. */
/* Butirnya lembut dan beragam ukuran; titik kecil yang tajam terbaca sebagai bintang. */
export const Debu: React.FC<{ T: number; jumlah: number; warna?: string }> = ({ T, jumlah, warna = '#FFE9C4' }) => <>{Array.from({ length: jumlah }, (_, i) => {
  const z = acak(i, 5), v = 6 + z * 14, x = ((acak(i, 6) * 2000 + T * v + 26 * Math.sin(T * 0.5 + i)) % 2000) - 40, y = 1120 - ((acak(i, 7) * 1160 + T * v * 0.6 + 16 * Math.sin(T * 0.7 + i * 2)) % 1160);
  const dekat = Math.max(0, 1 - Math.hypot((x - 1560) / 1150, (y + 40) / 800), 1 - Math.hypot((x - 180) / 1150, (y - 1060) / 800)), kelip = 0.7 + 0.3 * Math.sin(T * (0.8 + z) + i * 1.7), r = 5 + z * z * z * 22;
  return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: `radial-gradient(${warna}, ${warna}88 35%, transparent 70%)`, opacity: Math.min(0.9, (0.14 + 0.95 * dekat) * kelip * (1 - 0.5 * z)) }} />;
})}</>;

/** Latar berkedalaman: dua sumber cahaya yang bergeser pelan, lantai kisi, dan debu cahaya. mulai = bingkai film saat adegan dimulai, supaya cahaya tidak melompat di sambungan. */
export const Panggung: React.FC<{ s: Suasana; mulai?: number; debu?: number; halus?: number; tepi?: number }> = ({ s, mulai = 0, debu = 26, halus: h = 64, tepi = 0.45 }) => {
  const T = (useCurrentFrame() + mulai) / 30, a = Math.sin(T * 0.22) * 90, b = Math.cos(T * 0.17) * 110;
  return (
    <AbsoluteFill style={{ background: s.dasar, overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: `radial-gradient(1250px 820px at ${1560 + a}px ${-40 + b * 0.4}px, ${s.lampu[0]}, transparent 72%), radial-gradient(1300px 900px at ${180 - b}px ${1060 + a * 0.3}px, ${s.lampu[1]}, transparent 72%)` }} />
      {s.lantai !== false && <div style={{ position: 'absolute', left: -960, width: 3840, top: 880, height: 900, transformOrigin: '50% 0', transform: 'perspective(700px) rotateX(64deg)', backgroundImage: 'linear-gradient(rgba(255,255,255,.13) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.13) 2px, transparent 2px)', backgroundSize: '120px 120px', backgroundPosition: `0 ${(T * 14) % 120}px`, maskImage: 'linear-gradient(transparent, #000 22%, #000 55%, transparent)' }} />}
      {Array.from({ length: debu }, (_, i) => { const z = 0.35 + acak(i, 1) * 0.65, x = (acak(i, 2) * 2100 + T * 9 * z) % 2100 - 90, y = 1160 - ((acak(i, 3) * 1240 + T * 13 * z) % 1240), r = 3 + z * z * 13; return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: '#fff', opacity: 0.05 + 0.11 * (1 - z) + 0.03 * Math.sin(T * 0.9 + i), filter: `blur(${z * 3}px)` }} />; })}
      {h > 0 && <Debu T={T} jumlah={h} />}
      {/* Tepi gelap ada di belakang isi, supaya teks di pinggir layar tidak ikut redup. */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 82% at 50% 48%, transparent 55%, rgba(0,0,0,${tepi}))` }} />
    </AbsoluteFill>
  );
};

/** Pendar hanya untuk warna hangat jenuh (aksen dan merah). Putih dan abu-abu tidak ikut, jadi teks tetap tajam. */
export const Pendar: React.FC<{ kuat?: number; children: React.ReactNode }> = ({ kuat = 0.6, children }) => {
  const id = React.useId().replace(/[^\w]/g, '');
  return (
    <>
      <svg width={0} height={0} style={{ position: 'absolute' }}><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" result="t" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.7 0 -1.7 0 -0.55" />
        <feComposite in="t" in2="SourceAlpha" operator="in" result="p" /><feGaussianBlur in="p" stdDeviation="20" result="k" />
        <feComponentTransfer in="k" result="q"><feFuncA type="linear" slope={kuat} /></feComponentTransfer><feMerge><feMergeNode in="q" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter></svg>
      <AbsoluteFill style={{ filter: `url(#${id})` }}>{children}</AbsoluteFill>
    </>
  );
};

/** Dorongan kamera yang sangat pelan. jauh = pembesaran di akhir adegan. Titik tumpunya di atas, supaya judul dan label hampir diam. */
export const Dorong: React.FC<{ jauh?: number; children: React.ReactNode }> = ({ jauh = 0.025, children }) => {
  const f = useCurrentFrame(), { durationInFrames: d } = useVideoConfig();
  return <AbsoluteFill style={{ transformOrigin: '50% 4%', transform: `scale(${1 + jauh * (f / d)})` }}>{children}</AbsoluteFill>;
};

/** Kamera berkunci: [detik, pembesaran, pusatX, pusatY]. Latar ikut bergerak lebih sedikit daripada isi, supaya terasa berjarak. */
export type Kunci = [number, number, number, number];
export const kamera = (t: number, K: Kunci[]) => { if (t <= K[0][0]) return K[0].slice(1); const i = K.findIndex(k => t < k[0]); if (i < 0) return K[K.length - 1].slice(1); const a = K[i - 1], b = K[i], p = halus((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * p); };
export const Kamera: React.FC<{ kunci: Kunci[]; dalam?: number; children: React.ReactNode }> = ({ kunci, dalam = 1, children }) => {
  const [z, x, y] = kamera(useCurrentFrame() / 30, kunci), s = 1 + (z - 1) * dalam, cx = 960 + (x - 960) * dalam, cy = 540 + (y - 540) * dalam, jepit = (v: number, m: number) => (dalam < 1 ? Math.min(0, Math.max(m * (1 - s), v)) : v);
  return <AbsoluteFill style={{ transformOrigin: '0 0', transform: `translate(${jepit(960 - cx * s, 1920)}px, ${jepit(540 - cy * s, 1080)}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

const BUTIR = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  1.6 0 0 0 -.45"/></filter><rect width="320" height="320" filter="url(#n)"/></svg>')}")`;
/** Butiran halus yang diam. Gunanya menyamarkan garis-garis pada gradasi gelap. Jangan digerakkan: butiran yang berganti tiap bingkai membuat berkas puluhan kali lebih besar. */
export const Butiran: React.FC<{ kuat?: number }> = ({ kuat = 0.07 }) => <AbsoluteFill style={{ pointerEvents: 'none', backgroundImage: BUTIR, opacity: kuat }} />;

/** Bilah kemajuan per babak. p = kemajuan 0..1 di babak yang sedang berjalan. */
export const BilahBab: React.FC<{ jumlah: number; kini: number; p: number; aksen: string }> = ({ jumlah, kini, p, aksen }) => (
  <div style={{ position: 'absolute', left: 100, right: 100, top: 10, height: 6, display: 'flex', gap: 12 }}>
    {Array.from({ length: jumlah }, (_, i) => <div key={i} style={{ flex: 1, borderRadius: 3, background: 'rgba(255,255,255,.2)', overflow: 'hidden' }}><div style={{ height: '100%', borderRadius: 3, background: aksen, width: `${(i < kini ? 1 : i === kini ? p : 0) * 100}%` }} /></div>)}
  </div>
);

/** Garis cahaya menyapu dari atas ke bawah sambil membuka isi baru. Untuk pergantian babak, bukan tiap adegan.
 * Adegan lama harus masih tampil di bawahnya (tumpuk selama `lama` bingkai), dan adegan baru harus sudah berisi sejak awal. */
export const Sapuan: React.FC<{ lama?: number; aksen: string; children: React.ReactNode }> = ({ lama = 22, aksen, children }) => {
  const f = useCurrentFrame(), y = halus(f / lama) * 1120;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: f < lama ? `inset(0 0 ${Math.max(0, 1080 - y)}px 0)` : undefined }}>{children}</AbsoluteFill>
      {f < lama && <div style={{ position: 'absolute', left: 0, right: 0, top: y - 90, height: 92, background: `linear-gradient(transparent, ${aksen}55)`, borderBottom: `4px solid ${aksen}` }} />}
    </AbsoluteFill>
  );
};

/** Pembanding dengan garis geser. x = letak garis 0..1; kiri = sebelum. */
export const Banding: React.FC<{ x: number; kiri: React.ReactNode; kanan: React.ReactNode; label: [string, string]; aksen: string }> = ({ x, kiri, kanan, label, aksen }) => {
  const px = x * 1920, o = interpolate(x, [0, 0.03, 0.97, 1], [0, 1, 1, 0]), cap: React.CSSProperties = { position: 'absolute', top: 984, padding: '8px 24px', borderRadius: 30, fontFamily: '"Segoe UI", sans-serif', fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', opacity: o };
  return (
    <AbsoluteFill>
      <AbsoluteFill>{kanan}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - px}px 0 0)` }}>{kiri}</AbsoluteFill>
      <div style={{ position: 'absolute', left: px - 3, width: 6, top: 0, bottom: 0, background: '#fff', opacity: o, boxShadow: '0 0 24px rgba(0,0,0,.6)' }} />
      <div style={{ position: 'absolute', left: px - 32, top: 880, width: 64, height: 64, borderRadius: 32, background: '#fff', color: '#111', opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '700 30px "Segoe UI"' }}>◂▸</div>
      <div style={{ ...cap, right: 1920 - px + 48, background: '#14161A', color: '#fff' }}>{label[0]}</div>
      <div style={{ ...cap, left: px + 48, background: aksen, color: '#14161A' }}>{label[1]}</div>
    </AbsoluteFill>
  );
};
