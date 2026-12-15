# RuangAcara — Marketplace Vendor Acara (Demo)
Situs statis: HTML, CSS, dan JavaScript murni. Data disimpan di `localStorage` browser.

## Menjalankan
- Buka `index.html` langsung di browser, atau jalankan server statis: `python3 -m http.server 8000` lalu buka http://localhost:8000
- Font DM Sans dimuat dari Google Fonts (jika offline, otomatis memakai font sistem). Gambar berupa ilustrasi SVG lokal.

## Admin
Buka `admin.html`, kata sandi demo: `admin123`. Login ini hanya contoh, **bukan keamanan produksi** (kata sandi ada di kode sumber).
Tombol "Reset Data Demo" mengembalikan data awal. Semua vendor, ulasan, dan booking awal adalah **data demonstrasi fiktif**.

## Struktur
`css/style.css` • `js/data.js` (data contoh) • `js/storage.js` (localStorage) • `js/main.js` (util, navbar, beranda) • `js/vendors.js` (katalog & detail) • `js/booking.js` (booking & pendaftaran vendor) • `js/admin.js` (dashboard CRUD)

## Catatan
Vendor baru dari formulir pendaftaran berstatus "menunggu"; ubah ke "aktif" di admin agar tampil di katalog.
