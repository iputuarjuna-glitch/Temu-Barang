
# DAFTAR API TEMU BARANG

Dokumen ini berisi daftar API yang dibutuhkan untuk menghubungkan frontend dengan backend TEMU BARANG.

## 1. API Register
- Method: POST
- File: auth/register.php
- Data: nama, email, password
- Fungsi: Mendaftarkan akun pengguna.

## 2. API Login
- Method: POST
- File: auth/login.php
- Data: email, password
- Fungsi: Memproses login pengguna.

## 3. API Tambah Laporan
- Method: POST
- File: laporan/tambah.php
- Data: nama, status, lokasi, deskripsi, tanggal
- Fungsi: Menambahkan laporan barang hilang atau ditemukan.

## 4. API Tampilkan Laporan
- Method: GET
- File: laporan/tampil.php
- Fungsi: Menampilkan seluruh laporan barang.

## 5. API Detail Laporan
- Method: GET
- File: laporan/detail.php
- Parameter: id
- Fungsi: Menampilkan detail laporan berdasarkan ID.

## Catatan
Daftar API ini merupakan rancangan awal dan perlu disepakati bersama anggota yang mengerjakan backend sebelum implementasi.
