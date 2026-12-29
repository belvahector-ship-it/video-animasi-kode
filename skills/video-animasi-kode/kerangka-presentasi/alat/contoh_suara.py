"""Menyiapkan contoh suara per nada: potong, rapatkan jeda, samakan keras suara, lalu ukur nadanya.
python contoh_suara.py rekaman.wav                              -> ukur saja
python contoh_suara.py rekaman.wav AWAL AKHIR keluar.wav [0.32] -> potong (detik), jeda maksimal 0,32 detik
Masukan WAV 16 bit; butuh numpy."""
import sys, wave
import numpy as np

def baca(p):
    w = wave.open(p); assert w.getsampwidth() == 2, 'ubah dulu ke WAV 16 bit'
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels())[:, 0] / 32768, w.getframerate()

def ukur(x, sr):
    n, h = int(.04 * sr), int(.01 * sr); I = range(0, len(x) - n, h)
    d = 20 * np.log10(np.array([np.sqrt((x[i:i + n] ** 2).mean() + 1e-12) for i in I])); hi = np.percentile(d, 90); F = []
    for k, i in enumerate(I):
        if d[k] < hi - 22: continue
        r = np.fft.irfft(abs(np.fft.rfft(x[i:i + n] * np.hanning(n), 4 * n)) ** 2)[:n]; a, b = int(sr / 350), int(sr / 70); q = a + r[a:b].argmax()
        if r[q] > .5 * r[0]: F.append(sr / q)
    m = np.median(F); s = 12 * np.log2(np.array(F) / m); s = s[abs(s) < 11]
    return dict(detik=round(len(x) / sr, 1), nada_tengah_hz=round(float(m)), rentang_semiton=round(float(np.percentile(s, 95) - np.percentile(s, 5)), 1),
                bagian_bicara=round(float((d > hi - 28).mean()), 2), latar_db=round(float(np.percentile(d, 3))), pecah=int((abs(x) > .995).sum()))

def rapatkan(x, sr, maks):
    h = int(.01 * sr); d = np.array([20 * np.log10(np.sqrt((x[i:i + 2 * h] ** 2).mean()) + 1e-9) for i in range(0, len(x) - 2 * h, h)])
    diam = d < np.percentile(d, 90) - 25; out, i = [], 0
    while i < len(diam):
        j = i
        while j < len(diam) and diam[j] == diam[i]: j += 1
        s = x[i * h:j * h].copy()
        if diam[i] and (j - i) * h / sr > maks:
            k, f = int(maks / 2 * sr), int(.02 * sr); u, v, r = s[:k].copy(), s[-k:].copy(), np.linspace(1, 0, f)
            u[-f:] = u[-f:] * r + v[:f] * (1 - r); s = np.concatenate([u, v[f:]])
        out.append(s); i = j
    y = np.concatenate(out); return y * min(.89 / abs(y).max(), .141 / np.sqrt((y[abs(y) > .01] ** 2).mean()))

if __name__ == '__main__':
    a = sys.argv; x, sr = baca(a[1])
    if len(a) < 5: print(ukur(x, sr)); sys.exit()
    x = x[int(float(a[2]) * sr):int(float(a[3]) * sr)]; print('asal', ukur(x, sr)); y = rapatkan(x, sr, float(a[5]) if len(a) > 5 else .32)
    with wave.open(a[4], 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y * 32767).astype(np.int16).tobytes())
    print('jadi', ukur(y, sr))
