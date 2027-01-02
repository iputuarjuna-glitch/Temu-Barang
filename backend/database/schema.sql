CREATE DATABASE IF NOT EXISTS temu_barang_uti
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE temu_barang_uti;

-- Tabel pengguna (autentikasi)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabel laporan barang hilang & ditemukan
CREATE TABLE IF NOT EXISTS laporan_barang (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(150) NOT NULL,
    status ENUM('Hilang', 'Ditemukan') NOT NULL,
    lokasi VARCHAR(150) NOT NULL,
    deskripsi TEXT NOT NULL,
    foto VARCHAR(255) NULL
    tanggal DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Data contoh awal (opsional untuk pengujian)
INSERT INTO laporan_barang (nama, status, lokasi, deskripsi, tanggal) VALUES
('Tas Ransel Hitam', 'Hilang', 'Area Kampus Gedung A', 'Berisi buku catatan PBO dan charger laptop warna hitam.', '2026-12-20'),
('Handphone Android', 'Ditemukan', 'Perpustakaan UTI', 'Casing bening dengan stiker logo Teknokrat di bagian belakang.', '2026-12-22'),
('Dompet Kulit Cokelat', 'Hilang', 'Area Parkir Motor', 'Berisi KTM Universitas Teknokrat Indonesia atas nama mahasiswa.', '2026-12-24');