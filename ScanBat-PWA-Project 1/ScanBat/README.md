# ScanBat

PWA pemindai barcode baterai dengan penyimpanan lokal IndexedDB, fallback localStorage, dan mode offline melalui Service Worker.

## Build
```bash
npm install
python scripts-make-icons.py
npm run build
```
Hasil deploy ada di `dist/`. Upload isi folder `dist` ke GitHub Pages / Netlify / Cloudflare Pages. Untuk GitHub Pages, set Pages ke branch `gh-pages` atau deploy folder `dist` dengan GitHub Actions. `base: './'` mendukung subpath.

## Catatan
- Decoder ZXing dan XLSX dibundel saat build, tanpa CDN runtime.
- Kamera memerlukan HTTPS dan izin kamera.
- Setelah deployment, buka sekali saat online agar service worker meng-cache aset; kemudian buka dari ikon PWA / browser saat offline.
- Beberapa browser iOS dapat menghapus data/cache saat ruang penyimpanan rendah; lakukan backup JSON berkala.
