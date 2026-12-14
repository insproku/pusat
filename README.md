# Inspektur Properti — Website Starter
Website statis multi-halaman dengan gaya hitam & emas.

## Struktur
- `index.html` beranda
- `about.html`, `services.html`, `process.html`, `pricing.html`
- `articles.html`, `article.html`, `data/articles.json`
- `contact.html` formulir booking (belum aktif)
- `404.html`
- `assets/css/style.css`
- `assets/js/config.js`, `assets/js/main.js`

## GitHub + Cloudflare Pages
1. Buat repository GitHub `inspektur-properti`.
2. Upload seluruh isi folder ini ke root repository.
3. Cloudflare Pages → Create project → Connect to Git → pilih repository.
4. Framework preset: None; build command kosong; output directory `/` atau root.
5. Uji halaman desktop dan mobile.

## API booking
Endpoint Apps Script telah diisi pada `assets/js/config.js`. `bookingEnabled` tetap `false` karena tes Postman belum membuktikan pengiriman browser lintas-domain (CORS/redirect). Jangan aktifkan sampai tes browser, validasi, dan anti-spam diselesaikan.

## Sebelum rilis
Finalisasi logo, nomor WhatsApp, tautan sosial, batas cakupan promo, isi artikel, kebijakan privasi, dan integrasi booking.
