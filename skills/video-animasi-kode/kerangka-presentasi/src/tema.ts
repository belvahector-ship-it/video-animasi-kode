// Ambil warna dan huruf dari slide asli; jangan mengarang gaya baru. Huruf harus terpasang di komputer yang merender.
export const W = { latar: '#0F1720', panel: '#1A2430', garis: '#33414F', aksen: '#F2B134', baik: '#3FB68B', buruk: '#E5616B', teks: '#EEF2F5', redup: '#A9B4BF' };
/** Kosmetik per babak; kunci '' = adegan tanpa babak. Babak yang tidak ditulis tampil polos. Aturannya di references/kosmetik.md. */
export const SUASANA: Record<string, import('./kosmetik').Suasana> = {
  '': { dasar: '#0D1626', lampu: ['rgba(242,177,52,.18)', 'rgba(64,112,210,.32)'], pendar: 0.5 },
  A: { dasar: '#0D1626', lampu: ['rgba(242,177,52,.18)', 'rgba(64,112,210,.32)'], pendar: 0.5 },
  B: { dasar: '#13122A', lampu: ['rgba(124,92,230,.32)', 'rgba(242,177,52,.14)'], pendar: 0.5 },
};
export const JUDUL = 'Bahnschrift, "Segoe UI", sans-serif';
export const ISI = '"Segoe UI", sans-serif';
