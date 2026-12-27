# Chiikawa Runner

Game endless runner 3 lajur bertema pastel berbasis HTML5 Canvas dan Web Audio API (proyek fan-made non-komersial).

Live demo: https://ilhamxkyo.github.io/chiikawa-runner/

## Quickstart

```bash
git clone https://github.com/IlhamXkyo/chiikawa-runner.git
cd chiikawa-runner
python -m http.server 8000
```

Buka `http://localhost:8000` di browser modern. Untuk verifikasi sintaks dan unit test (Node.js 20+):

```bash
npm run check
npm test
```

## Kontrol

- Desktop: `ArrowLeft`/`ArrowRight` atau `A`/`D` (pindah lajur), `ArrowUp`/`W`/`Space` (lompat), `ArrowDown`/`S` (merunduk).
- Mobile: swipe kiri/kanan/atas/bawah.
- Audio: tombol mute tersedia di pojok kanan atas halaman game.

## Fitur & Perbaikan Teknis

- 3 pilihan karakter (Usagi, Hachiware, Chiikawa) dengan item koleksi masing-masing (wortel, ikan, onigiri).
- Normalisasi `deltaTime` agar kecepatan gerak dan spawn konsisten di layar 60Hz hingga 144Hz.
- Skor akhir tidak lagi menghitung ganda bonus koin (koin menambah +50 poin saat diambil).
- Audio prosedural Web Audio API dengan tombol mute di layar game dan guard `try/catch` untuk `localStorage`/`sessionStorage`.
- Mendukung `prefers-reduced-motion` dan `tabular-nums` pada tampilan skor.

## Batasan & Disclaimer Hak Cipta

- Proyek ini adalah karya fan-made non-komersial untuk latihan pengembangan web; hak cipta karakter Chiikawa adalah milik Nagano. Lisensi MIT pada repositori ini hanya berlaku untuk kode sumber proyek, bukan merek atau karakter pihak ketiga.
- Statistik kecepatan/lompatan pada layar pilih karakter bersifat kosmetik.
- Rendering karakter memakai emoji sistem sehingga tampilannya bergantung pada OS/browser pengguna.

## Lisensi

Kode sumber dirilis di bawah lisensi MIT. Lihat [LICENSE](LICENSE).
