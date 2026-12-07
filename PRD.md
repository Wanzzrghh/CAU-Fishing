# PRD: Website CAU Fishing

Versi: 1.0
Status: Draft untuk dikerjakan

---

## 1. Ringkasan

CAU Fishing adalah usaha penjualan umpan pancing. Website ini berfungsi sebagai etalase katalog produk, keranjang belanja, dan jalur pemesanan ke WhatsApp. Pembeli tidak melakukan pembayaran di website. Setelah memilih produk, pembeli menekan satu tombol untuk mengirim seluruh pesanan ke WhatsApp penjual.

## 2. Tujuan

- Menampilkan seluruh produk umpan beserta harga dengan jelas.
- Memudahkan pembeli memesan beberapa produk sekaligus.
- Memberikan informasi toko: lokasi, jam buka, dan cara pemesanan.
- Tampilan mengikuti identitas toko (biru dan kuning).

## 3. Target Pengguna

- Pemancing hobi dan pemancing rutin di sekitar Bandung dan Kabupaten Bandung.
- Pengguna HP sebagai perangkat utama (mobile-first), tetapi tetap nyaman di desktop.
- Pengguna yang tidak familiar dengan aplikasi rumit, sehingga alur harus sederhana.

## 4. Ruang Lingkup

### 4.1 Termasuk (In Scope)

- Halaman Beranda
- Halaman Katalog Produk (dengan keranjang)
- Halaman Lokasi & Jam Buka
- Keranjang belanja (tambah, kurangi, hapus item)
- Tombol "Pesan via WhatsApp" yang mengirim seluruh isi keranjang dalam satu pesan
- Tombol WhatsApp mengambang (floating) di pojok kanan bawah
- Penyimpanan keranjang di browser (localStorage) agar tidak hilang saat halaman di-refresh

### 4.2 Tidak Termasuk (Out of Scope, versi 1)

- Pembayaran online
- Login atau akun pengguna
- Panel admin untuk mengubah produk (produk diubah langsung di file data)
- Sistem stok otomatis
- Domain berbayar (versi 1 memakai link gratis)
- Halaman Tentang Kami, FAQ, dan blog (bisa ditambahkan di versi berikutnya)

## 5. Informasi Toko

| Item | Detail |
|---|---|
| Nama toko | CAU Fishing |
| Alamat | Jl. Babakan Ciamis No.80, Bandung |
| Jam buka | 09.00 - 21.00 setiap hari |
| WhatsApp pemesanan | 085185902620 (format link: `https://wa.me/6285185902620`) |
| Tagline | Sementara: "Umpan Pilihan Pemancing" (akan diganti dengan tagline resmi) |
| Logo | Sementara memakai teks "CAU Fishing" sederhana, nanti diganti logo resmi |
| Bahasa | Bahasa Indonesia, dengan sedikit sentuhan Sunda di tagline |

## 6. Daftar Produk

Harga ditulis per **Kg**, kecuali **Cingok** yang dijual per **Wadah**.

| No | Produk | Harga | Satuan |
|---|---|---|---|
| 1 | Cingok | Rp50.000 | per Wadah |
| 2 | Buyur | Rp15.000 | per Kg |
| 3 | Cacing Tiger | Rp70.000 | per Kg |
| 4 | Magot Hidup | Rp15.000 | per Kg |
| 5 | Magot Mati | Rp10.000 | per Kg |
| 6 | Wajit | Rp15.000 | per Kg |
| 7 | Asang | Rp10.000 | per Kg |
| 8 | Peujit Ikan Mas | Rp20.000 | per Kg |
| 9 | Kulit Salmon | Rp15.000 | per Kg |
| 10 | Daging Salmon | Rp25.000 | per Kg |
| 11 | Silaru | Rp20.000 | per Kg |
| 12 | Kijing | Rp10.000 | per Kg |

Catatan: Magot dijual dalam dua jenis, yaitu **Magot Hidup** (Rp15.000 per Kg) dan **Magot Mati** (Rp10.000 per Kg).

Semua produk memakai foto dummy sementara. Foto asli akan diganti nanti. Harga disimpan di satu file data (`src/data/products.js`) agar mudah diubah.

## 7. Struktur Halaman

1. **Beranda**
   - Header: logo teks CAU Fishing dan tagline
   - Banner singkat dengan warna biru dan kuning
   - Tombol "Lihat Katalog"
   - Info singkat jam buka dan lokasi
2. **Katalog**
   - Grid kartu produk: foto, nama, harga per Kg, input jumlah (Kg), tombol "Tambah"
   - Ikon keranjang dengan jumlah item di header
3. **Keranjang**
   - Daftar item, jumlah, subtotal per item, total keseluruhan
   - Tombol tambah atau kurangi jumlah, dan hapus item
   - Tombol "Pesan via WhatsApp" (membuka WhatsApp dengan pesan terisi)
   - Bisa berupa drawer atau halaman terpisah, mengikuti keputusan implementasi
4. **Lokasi & Jam Buka**
   - Alamat lengkap
   - Jam buka
   - Embed peta Google Maps (opsional, bisa ditambahkan nanti)
   - Tombol "Buka di Google Maps"

Navigasi utama: Beranda, Katalog, Lokasi, dan ikon keranjang.

## 8. Format Pesan WhatsApp

Pesan dibuat otomatis dari isi keranjang, dengan format seperti ini:

```
Halo CAU Fishing, saya ingin memesan:

1. Cingok - 2 Wadah (Rp100.000)
2. Buyur - 1 Kg (Rp15.000)

Total: Rp115.000

Terima kasih.
```

Untuk produk per Kg, jumlah boleh desimal (misalnya 0,5 Kg). Untuk Cingok (per wadah), jumlah harus bilangan bulat. Format rupiah memakai titik sebagai pemisah ribuan.

## 9. Desain

- Warna utama: **biru** (gelap ke sedang), misalnya `#0B3C6F`
- Warna aksen: **kuning**, misalnya `#FFC929`, dipakai untuk tombol penting (Tambah, Pesan via WhatsApp)
- Latar belakang: putih atau biru sangat muda agar teks mudah dibaca
- Gaya: bersih, modern, dan jelas (tidak terlalu ramai)
- Font: sans-serif yang mudah dibaca (misalnya Poppins atau Inter)
- Responsive: nyaman di HP (lebar 360px ke atas) dan desktop

## 10. Teknologi

- **React** dengan **Vite** (build tool)
- CSS biasa atau CSS Modules (tanpa framework CSS berat)
- Routing dengan **React Router**
- State keranjang dengan React Context atau `useState`, disimpan di localStorage
- Hosting gratis: **Netlify** atau **Vercel**, dengan domain gratis dari platform tersebut
- Version control: **Git**, dengan repository di **GitHub** (private)

## 11. Struktur Folder yang Diharapkan

```
Web CAU/
├── AGENTS.md
├── PRD.md
├── README.md
├── package.json
├── index.html
├── public/
│   └── images/          (foto produk dummy, nanti diganti)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── products.js  (data produk dan harga)
    ├── config/
    │   └── store.js     (nomor WA, alamat, jam buka)
    ├── context/
    │   └── CartContext.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── CartDrawer.jsx
    │   ├── WhatsAppFloat.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── Catalog.jsx
        └── Location.jsx
```

## 12. Kriteria Selesai (Definition of Done)

- [ ] Semua 12 produk tampil dengan harga dan satuan yang benar (Cingok per wadah, lainnya per Kg).
- [ ] Pembeli bisa menambah, mengurangi, dan menghapus item di keranjang.
- [ ] Total harga di keranjang dihitung dengan benar.
- [ ] Tombol "Pesan via WhatsApp" membuka WhatsApp dengan nomor 6285185902620 dan pesan terisi sesuai keranjang.
- [ ] Keranjang tetap ada setelah halaman di-refresh.
- [ ] Halaman Lokasi menampilkan alamat dan jam buka yang benar.
- [ ] Tampilan rapi di HP dan desktop.
- [ ] Website bisa di-build (`npm run build`) tanpa error.
- [ ] Website sudah di-deploy ke Netlify atau Vercel dan bisa diakses lewat link gratis.
- [ ] Kode sudah di-commit dan di-push ke GitHub.

## 13. Di Luar Versi 1 (Rencana Berikutnya)

- Ganti foto dummy dengan foto asli
- Ganti logo dan tagline resmi
- Halaman Tentang Kami dan FAQ
- Status stok (Tersedia / Habis)
- Panel admin untuk ubah produk tanpa edit kode
- Domain sendiri (misalnya caufishing.com)

## 14. Catatan

Semua harga dan satuan sudah dikonfirmasi oleh pemilik toko.
