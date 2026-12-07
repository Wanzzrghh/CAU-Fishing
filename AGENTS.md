# AGENTS.md: Aturan untuk AI Agent (CAU Fishing)

Dokumen ini wajib dibaca dan diikuti oleh agent (Kilo Code / OpenCode) sebelum mengerjakan apa pun di folder ini. Baca juga `PRD.md` untuk kebutuhan produk.

---

## 1. Gambaran Proyek

- Nama: CAU Fishing, website katalog dan pemesanan umpan pancing.
- Pemesanan dilakukan lewat WhatsApp, bukan pembayaran online.
- Bahasa antarmuka: **Bahasa Indonesia**. Sedikit istilah Sunda hanya boleh di tagline.
- Lokasi proyek: `C:\Users\User\Documents\AI dan STUDY\Web CAU`

## 2. Teknologi (Wajib)

- React + Vite (JavaScript, bukan TypeScript, kecuali diminta).
- React Router untuk navigasi.
- CSS biasa atau CSS Modules. **Jangan** menambah library UI berat (Bootstrap, MUI, Tailwind, dan sejenisnya) tanpa persetujuan.
- Jangan menambah dependensi baru tanpa menjelaskan alasannya kepada pemilik proyek.
- Jangan memakai backend atau database. Semua data ada di `src/data/products.js`.

## 3. Data yang Tidak Boleh Diubah Sembarangan

- **Nomor WhatsApp**: `6285185902620`. Simpan di `src/config/store.js`. Jangan ubah format atau nomornya kecuali diminta secara eksplisit.
- **Harga dan nama produk**: ikuti persis `PRD.md` Bagian 6. Jangan membulatkan, mengubah satuan, atau menambah produk tanpa diminta.
- **Alamat**: Jl. Babakan Ciamis No.80, Bandung.
- **Jam buka**: 09.00 sampai 21.00.

Jika menemukan data yang terlihat salah atau ambigu, **tanyakan dulu** kepada pemilik. Jangan menebak.

## 4. Aturan Desain

- Warna utama: biru (contoh `#0B3C6F`).
- Warna aksen: kuning (contoh `#FFC929`), untuk tombol utama dan highlight.
- Semua warna disimpan sebagai CSS variable di `src/index.css`. Jangan menulis kode warna langsung (hardcoded) di komponen.
- Desain harus responsive: nyaman di layar 360px ke atas.
- Gaya bersih dan tidak ramai. Hindari animasi berlebihan.
- Foto produk saat ini adalah dummy di `public/images/`. Gunakan nama file yang sama seperti di `products.js` agar mudah diganti nanti.
- Logo dan tagline masih sementara. Simpan teks tagline di `src/config/store.js` agar mudah diganti.

## 5. Aturan Keranjang dan WhatsApp

- Keranjang disimpan di localStorage dengan key `cau-cart`.
- Produk per Kg: jumlah boleh desimal (misalnya 0,5 Kg).
- Cingok (per wadah): jumlah harus bilangan bulat.
- Format rupiah: `Rp15.000` (titik sebagai pemisah ribuan).
- Pesan WhatsApp dibuat dari isi keranjang dengan `encodeURIComponent`, lalu dibuka dengan `https://wa.me/6285185902620?text=...`.
- Jika keranjang kosong, tombol "Pesan via WhatsApp" harus nonaktif.

## 6. Struktur Folder

Ikuti struktur di `PRD.md` Bagian 11. Jangan memindahkan atau mengganti nama folder utama tanpa persetujuan.

- Data produk: `src/data/`
- Konfigurasi toko: `src/config/`
- Komponen: `src/components/`
- Halaman: `src/pages/`

## 7. Aturan Git (Wajib)

Proyek ini memakai Git. Ikuti aturan berikut:

1. Sebelum mulai mengerjakan sesuatu, jalankan `git status` untuk memastikan kondisi repository.
2. Setelah menyelesaikan satu perubahan yang berfungsi (misalnya "tambah halaman Lokasi"), buat **satu commit** dengan pesan singkat dalam Bahasa Inggris, dengan format:
   - `feat: add cart drawer`
   - `fix: correct total price calculation`
   - `style: update button color to yellow accent`
   - `docs: update PRD`
3. Satu commit = satu perubahan logis. Jangan mencampur banyak perubahan tidak berhubungan dalam satu commit.
4. **Jangan** melakukan `git push --force` atau `git reset --hard` tanpa persetujuan eksplisit.
5. **Jangan** menghapus branch atau commit yang sudah ada.
6. Sebelum mulai sesi kerja baru, jalankan `git pull` untuk mengambil perubahan terbaru dari GitHub.
7. Setelah commit, tanyakan kepada pemilik apakah perlu di-push ke GitHub.
8. File berikut **tidak boleh** di-commit:
   - `node_modules/`
   - `.env` atau file berisi kunci rahasia
   - `dist/`

Pastikan file `.gitignore` sudah berisi entri di atas.

## 8. Larangan

- Jangan mengubah `PRD.md` atau `AGENTS.md` tanpa diminta.
- Jangan menghapus file dari `public/images/` kecuali diganti dengan file baru yang namanya sama.
- Jangan menambahkan tracking, iklan, atau script pihak ketiga tanpa persetujuan.
- Jangan menyimpan data pelanggan atau mengirim data ke server lain.
- Jangan menjalankan perintah yang menghapus banyak file (misalnya `rm -rf`) tanpa konfirmasi.

## 9. Cara Kerja Agent

- Kerjakan satu bagian dalam satu waktu, sesuai urutan Bagian 12 di `PRD.md`.
- Sebelum membuat perubahan besar, jelaskan rencana singkatnya dalam Bahasa Indonesia.
- Setelah selesai, jelaskan apa yang berubah dan cara mengeceknya (misalnya "buka `npm run dev` lalu klik Katalog").
- Jika ada yang tidak jelas, tanyakan. Lebih baik bertanya daripada membuat asumsi yang salah.
- Gunakan Bahasa Indonesia yang sederhana saat berinteraksi dengan pemilik, karena pemilik belum terlalu familiar dengan kode.

## 10. Perintah Umum

- Instal dependensi: `npm install`
- Jalankan lokal: `npm run dev`
- Build produksi: `npm run build`
- Cek status Git: `git status`
- Ambil update dari GitHub: `git pull`
