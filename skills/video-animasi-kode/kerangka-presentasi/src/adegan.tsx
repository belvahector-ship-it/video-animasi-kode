// Contoh isi. Ganti seluruhnya; untuk video panjang, pecah menjadi satu berkas per babak.
import React from 'react';
import { Adegan, E, lerp, muncul, saat, seg, useDetik } from './dasar';
import { JUDUL, W } from './tema';

const Pembuka: React.FC = () => {
  const t = useDetik(), tiga = saat('1', 'tiga hal');
  return (
    <Adegan id="1">
      <div style={{ position: 'absolute', left: 160, top: 360, fontFamily: JUDUL, fontWeight: 700, fontSize: 132, ...muncul(t, -0.4) }}>Teh yang enak</div>
      <div style={{ position: 'absolute', left: 164, top: 560, fontSize: 60, color: W.aksen, ...muncul(t, tiga) }}>Tiga hal yang perlu dijaga</div>
    </Adegan>
  );
};

const KARTU = [['Suhu air', 'suhu air'], ['Takaran daun', 'takaran daun'], ['Lama menyeduh', 'lama menyeduh']];
const TigaHal: React.FC = () => {
  const t = useDetik(), kapan = KARTU.map(k => saat('2', k[1]));
  return (
    <Adegan id="2">
      {KARTU.map(([judul], i) => {
        const ada = seg(t, -0.3 + i * 0.12, 0.4 + i * 0.12, E.outCubic), nyala = seg(t, kapan[i], kapan[i] + 0.35, E.outBack);
        return (
          <div key={judul} style={{ position: 'absolute', left: 120 + i * 580, top: lerp(ada, 400, 360), width: 520, height: 360, boxSizing: 'border-box', padding: 44, borderRadius: 20, background: W.panel, border: `4px solid ${nyala > 0.5 ? W.aksen : W.garis}`, opacity: ada, transform: `scale(${lerp(nyala, 1, 1.05)})` }}>
            <div style={{ fontFamily: JUDUL, fontWeight: 700, fontSize: 110, color: nyala > 0.5 ? W.aksen : W.redup }}>{i + 1}</div>
            <div style={{ fontSize: 56, fontWeight: 600, whiteSpace: 'nowrap', color: nyala > 0.5 ? W.teks : W.redup }}>{judul}</div>
          </div>
        );
      })}
    </Adegan>
  );
};

const Penutup: React.FC = () => {
  const t = useDetik();
  return <Adegan id="3"><div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: JUDUL, fontWeight: 700, fontSize: 120, ...muncul(t, -0.3) }}>Jaga, lalu <span style={{ color: W.aksen, marginLeft: 34, ...muncul(t, saat('3', 'cicipi')) }}>cicipi</span></div></Adegan>;
};

/** Kunci = id di narasi.json. */
export const ADEGAN: Record<string, React.FC> = { '1': Pembuka, '2': TigaHal, '3': Penutup };
/** Judul babak dan cara masuknya. Kosongkan bila video pendek. */
export const BABAK: Record<string, { judul: string; masuk: 'pudar' | 'dorong' | 'kubus' | 'iris' }> = { A: { judul: 'Tiga hal', masuk: 'kubus' }, B: { judul: 'Penutup', masuk: 'iris' } };
/** Pasangan "dari>ke" yang gambarnya menyambung: tidak dipudarkan di sambungannya. Bingkai akhir dan awalnya harus sama persis. */
export const SAMBUNG: string[] = [];
