"""Mencocokkan waktu suara lama dan suara baru yang kata-katanya sama, supaya gerakan gambar tidak perlu ditulis ulang.
python sejajar.py lama.wav baru.wav keluar.json [AWAL-AKHIR ...]
AWAL-AKHIR = bagian suara LAMA (detik) yang kalimatnya tidak ada lagi di suara baru.
Hasil: waktu lama untuk tiap 0,1 detik waktu baru, mulai detik -1. Masukan WAV 16 bit; butuh numpy."""
import json, sys, wave
import numpy as np
H = .02

def baca(p):
    w = wave.open(p); assert w.getsampwidth() == 2, 'ubah dulu ke WAV 16 bit'
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels())[:, 0] / 32768, w.getframerate()

def ciri(x, r):  # 24 pita mel -> 13 koefisien, dinormalkan
    q = max(1, r // 8000); x = np.convolve(x, np.ones(q) / q, 'same')[::q]; r = r / q; n, h = int(.032 * r), int(H * r)
    P = abs(np.fft.rfft(np.stack([x[i:i + n] for i in range(0, len(x) - n + 1, h)]) * np.hanning(n), 512)) ** 2
    m = np.linspace(2595 * np.log10(1 + 120 / 700), 2595 * np.log10(1 + 3900 / 700), 26); f = 700 * (10 ** (m / 2595) - 1) * 512 / r; b = np.arange(257)
    M = np.stack([np.clip(np.minimum((b - f[i]) / (f[i + 1] - f[i]), (f[i + 2] - b) / (f[i + 2] - f[i + 1])), 0, None) for i in range(24)])
    C = np.log(P @ M.T + 1e-7 * P.max()) @ np.cos(np.pi / 24 * np.outer(np.arange(24) + .5, np.arange(13))); return (C - C.mean(0)) / (C.std(0) + 1e-6)

def jalur(a, b):  # DTW, dihitung per diagonal
    D = np.sqrt(np.maximum((a * a).sum(1)[:, None] + (b * b).sum(1) - 2 * a @ b.T, 0)); n, m = D.shape; C = np.full((n + 1, m + 1), 1e18); C[0, 0] = 0; B = np.zeros((n + 1, m + 1), np.int8)
    for s in range(2, n + m + 1):
        i = np.arange(max(1, s - m), min(n, s - 1) + 1); j = s - i; d = D[i - 1, j - 1]
        o = np.stack([C[i - 1, j - 1] + d, C[i - 1, j] + .75 * d, C[i, j - 1] + .75 * d]); k = o.argmin(0); C[i, j] = o[k, np.arange(len(i))]; B[i, j] = k
    i, j, p = n, m, []
    while i and j: p.append((i - 1, j - 1)); k = B[i, j]; i -= k != 2; j -= k != 1
    return np.array(p[::-1])

def haluskan(tb, tl, W, Wl, lam):  # garis mulus melewati pasangan waktu, supaya kamera tidak tersentak
    g = np.arange(-1, W + 1.05, .1); n = len(g); A, y = np.zeros((n, n)), np.zeros(n)
    def titik(t, o, w):
        f = (t + 1) / .1; k = min(int(f), n - 2); v = np.array([1 - f + k, f - k]); A[k:k + 2, k:k + 2] += w * np.outer(v, v); y[k:k + 2] += w * v * o
    for t, o in zip(tb, tl): titik(t, o, 1)
    for u in (-1, -.5, 0): titik(u, u, 6)
    for u in (0, .5, 1): titik(W + u - .2, Wl + u - .2, 2)
    D = np.diff(np.eye(n), 2, axis=0) / .01; return np.linalg.solve(A + lam * D.T @ D, y)

if __name__ == '__main__':
    a = sys.argv; B = [tuple(map(float, s.split('-'))) for s in a[4:]]; (xl, rl), (xb, rb) = baca(a[1]), baca(a[2]); cl, cb = ciri(xl, rl), ciri(xb, rb)
    tl = np.arange(len(cl)) * H + .016; ada = np.ones(len(cl), bool)
    for u, v in B: ada &= (tl < u) | (tl > v)
    p = jalur(cb, cl[ada]); tk = tl[ada]; m = np.array([tk[p[p[:, 0] == k, 1]].mean() for k in range(len(cb))]); tb = np.arange(len(cb)) * H + .016; s = slice(5, len(cb) - 5, 10)
    W, Wl = len(xb) / rb, len(xl) / rl; w = haluskan(tb[s], m[s], W, Wl, .3 if B else .12); d = np.diff(w) / .1; json.dump([round(float(q), 3) for q in w], open(a[3], 'w'))
    print(f'baru {W:.1f} dtk, lama {Wl:.1f} dtk | laju gambar {d.min():.2f}-{d.max():.2f} | selisih median {np.median(abs(np.interp(tb, -1 + .1 * np.arange(len(w)), w) - m)):.2f} dtk'); d.min() > 0 or print('PERIKSA: waktu berjalan mundur di suatu titik')
