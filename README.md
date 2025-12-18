# MySpeed — Paket Data (Admin Prototype)

Overview
--------
MySpeed adalah prototype panel admin untuk penjualan paket data. Tujuan proyek ini adalah menyediakan antarmuka sederhana namun fungsional untuk mengelola pelanggan, paket data, dan transaksi.

Ringkasan pengerjaan
--------------------
- Periode pengerjaan: **15 Desember 2025, 09:00** — **17 Desember 2025, 17:30**
- Estimasi durasi terfokus: ~20 jam (desain UI, implementasi CRUD, sinkronisasi, pengujian)

Fitur utama
-----------
- Login demo (autentikasi sederhana)
- Dashboard: metrik `Total Customer`, `Paket Aktif`, `Transaksi Hari Ini` dan tabel transaksi terbaru
- Data Customer: pencarian, tambah (modal), edit (drawer), hapus
- Paket Data: tampilan kartu paket, tambah/edit/hapus
- Transaksi: daftar, filter, tambah transaksi, detail/edit transaksi (drawer)
- Notifikasi (snackbar) untuk operasi sukses / error
- Sinkronisasi antar-tab via BroadcastChannel (fallback ke event window)
- Event global `dataUpdated` agar komponen menerima perubahan data tanpa reload
- Ketika transaksi dibuat untuk nama customer baru, sistem otomatis menambahkan entry customer ke `customers`

Teknologi
---------
- Frontend: React 18 (Hooks)
- UI: Material UI v5
- Mock API: json-server (port `4000`)
- HTTP client: axios (`src/api.js`)
- Routing: react-router-dom

Struktur penting
----------------
- Entry: `src/App.js`
- Komponen utama: `src/components/Dashboard.js`, `Customers.js`, `Packages.js`, `Transactions.js`, `Sidebar.js`, `Notifier.js`
- Helper: `src/broadcast.js` (sinkronisasi & pemberitahuan lintas-tab)

Instalasi & menjalankan (development)
-----------------------------------
1. Install dependensi

```bash
npm install
```

2. Jalankan json-server untuk API mock (endpoint: `http://localhost:4000`)

```bash
npm run server
```

3. Jalankan aplikasi React di terminal lain

```bash
npm start
```

4. Build produksi (opsional)

```bash
npm run build
```

API (json-server)
-----------------
- `GET /customers`, `POST /customers`, `PUT /customers/:id`, `DELETE /customers/:id`
- `GET /packages`, `POST /packages`, `PUT /packages/:id`, `DELETE /packages/:id`
- `GET /transactions`, `POST /transactions`, `PUT /transactions/:id`, `DELETE /transactions/:id`
- `GET /users` (sample)

Cara menguji (quick checks)
--------------------------
- Tambah transaksi baru dengan nama customer baru (contoh: "Adi Putra") → buka halaman `Data Customer` → customer baru tampil otomatis
- Tambah / edit / hapus paket atau customer → periksa Dashboard; statistik akan refresh otomatis (tanpa reload)
- Buka dua tab aplikasi, lakukan operasi di satu tab → periksa tab lain untuk melihat sinkronisasi via BroadcastChannel

Best practices & batasan
------------------------
- Prototype ini menggunakan `json-server` (mock). Untuk produksi, ganti dengan API yang nyata dan tambahkan otentikasi, validasi server-side, dan kontrol akses.
- Validasi form dasar sudah disediakan; untuk alur produksi pertimbangkan `react-hook-form` + `yup`.
- Saat ini penyimpanan user sederhana (localStorage) untuk demo.

Catatan implementasi
-------------------
- Notifier global: `src/components/Notifier.js` (menangani snackbar untuk pesan success/warning/error)
- Sinkronisasi multi-tab: `src/broadcast.js` menggunakan BroadcastChannel jika tersedia, dan selalu memancarkan event window sebagai fallback
- Event `dataUpdated` dipancarkan setelah operasi create/update/delete untuk menyinkronkan `Dashboard` dan list lainnya

Lisensi
-------
Project ini adalah prototype untuk keperluan demo dan evaluasi. Gunakan untuk pengembangan lebih lanjut sesuai kebutuhan.

Screenshot
----------
Berikut contoh tampilan (preview):

![Screenshot Login](docs/screenshot-1.png)

![Screenshot Dashboard](docs/screenshot-2.png)

Work log (jam kerja per hari)
----------------------------
Tabel berikut menyajikan ringkasan jam kerja terfokus selama periode pengerjaan.

| Tanggal     | Waktu Mulai | Waktu Selesai | Durasi (jam) | Kegiatan utama |
|-------------|:-----------:|:-------------:|:------------:|----------------|
| 15 Des 2025 | 09:00       | 17:30         | 8.50         | Desain UI; scaffold project; setup `json-server`; halaman `Dashboard` & `Sidebar` |
| 16 Des 2025 | 09:15       | 18:00         | 8.75         | Implementasi `Customers` & `Packages` CRUD; styling; responsive tweaks |
| 17 Des 2025 | 09:00       | 17:30         | 8.50         | `Transactions`, notifications, multi-tab sync, README & polishing |
| **Total**   |             |               | **25.75**    | (termasuk pengujian dan build) |

Notes:
- Waktu di atas adalah estimasi fokus kerja pada tugas inti prototype (termasuk coding, UI tweaks, dan pengujian). Beberapa jeda singkat untuk istirahat atau build mungkin terjadi.