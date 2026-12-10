# Peta Gastronomi Tradisional Kabupaten Pangandaran

WebGIS statis berbentuk globe 3D (HTML, CSS, JavaScript, MapLibre GL JS) tentang kuliner tradisional Kabupaten Pangandaran.

## Struktur
- `index.html` halaman utama
- `css/style.css` gaya glass dan neumorphism
- `js/config.js` warna kategori dan teks Tentang Proyek (isi nama anggota di sini)
- `js/data.js` data gastronomi dan lokasi (file utama yang diedit)
- `js/app.js` logika peta, pencarian, filter, detail, analisis
- `data/titik-gastronomi-pangandaran.csv` data titik untuk QGIS (EPSG:4326)
- `foto/` foto gastronomi, nama berkas `id-gastronomi-1.jpg`, misalnya `pindang-gunung-1.jpg`

## Menjalankan di komputer
Klik dua kali `index.html`. Perlu internet untuk citra satelit, font, dan MapLibre.

## Publikasi di GitHub Pages
1. Buat repositori publik di GitHub.
2. Unggah isi folder ini (bukan folder pembungkusnya), termasuk file `.nojekyll`.
3. Settings > Pages > Deploy from a branch > `main` > `/ (root)` > Save.
4. Tunggu 1 sampai 2 menit. Tautan: `https://NAMAANDA.github.io/NAMA-REPO/`.

## Memperbarui data
1. Buka `js/data.js`. Ganti `lat` dan `lng` dengan hasil survei GPS pada tiap titik, lalu tambahkan `valid: true`.
2. Lengkapi teks yang bertuliskan "isi dari narasumber".
3. Tambahkan foto ke `foto/`.
4. Perbarui juga CSV bila dipakai di QGIS.

## Mengelola data tanpa kode
Data bisa diedit lewat Google Sheets. Lihat `PANDUAN-ADMIN.md` dan `Template-Data-Gastronomi-Pangandaran.xlsx` di folder `admin-google-sheets`.
