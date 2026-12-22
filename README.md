# SMART TV HUB

SMART TV HUB adalah aplikasi katalog hiburan responsif untuk browser web, HP, dan browser Smart TV.

## Fitur pada source saat ini
- Antarmuka katalog premium, kategori, pencarian dan detail tayangan.
- Dashboard admin dengan sesi login bertanda tangan dan cookie HttpOnly.
- CRUD dasar konten: tambah, tampilkan, hapus; status draft/publikasi.
- Halaman pemutar video dari URL HTTPS yang dikelola admin.
- Supabase Postgres sebagai penyimpanan katalog.

## Setup lokal
1. Gunakan Node.js 20 atau lebih baru.
2. Jalankan `npm install` lalu `npm run dev`.
3. Buat proyek Supabase dan jalankan SQL pada `supabase/schema.sql`.
4. Salin `.env.example` menjadi `.env.local` dan isi semua variabel. Gunakan password admin kuat dan secret acak minimal 32 karakter.
5. Buka `http://localhost:3000/admin` untuk mengelola katalog.

## Variabel lingkungan
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only, jangan pernah gunakan prefix NEXT_PUBLIC_)
- `ADMIN_SESSION_SECRET` (minimal 32 karakter acak)
- `ADMIN_PASSWORD`

## Catatan pemutaran
Browser native mendukung MP4/H.264 secara luas; HLS/M3U8 tidak didukung native oleh semua browser TV. Untuk kompatibilitas HLS lintas perangkat, diperlukan integrasi HLS.js dan pengujian perangkat. DRM/stream berlisensi memerlukan konfigurasi dari pemegang hak. URL siaran tidak disediakan oleh starter ini.

## Batasan operasional
Belum tersedia akun pelanggan, langganan, rekomendasi personal, analytics, upload file, transcoding, DRM, EPG, atau daftar channel bawaan. Channel/film harus dimasukkan admin dari penyedia resmi. Layanan dapat gratis bagi pengguna, tetapi hosting, database, bandwidth video, dan lisensi konten dapat menimbulkan biaya operasional.
