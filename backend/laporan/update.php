<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, PUT');

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/Laporan.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan.']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$id        = intval($input['id'] ?? 0);
$nama      = trim($input['nama'] ?? '');
$status    = trim($input['status'] ?? '');
$lokasi    = trim($input['lokasi'] ?? '');
$deskripsi = trim($input['deskripsi'] ?? '');
$tanggal   = trim($input['tanggal'] ?? '');

if ($id <= 0 || $nama === '' || $status === '' || $lokasi === '' || $deskripsi === '' || $tanggal === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID dan semua field wajib diisi.']);
    exit;
}

try {
    $database = new Database();
    $db = $database->getConnection();
    $laporan = new Laporan($db);

    if (!$laporan->getById($id)) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Laporan tidak ditemukan.']);
        exit;
    }

    $laporan->setNama($nama);
    $laporan->setStatus($status);
    $laporan->setLokasi($lokasi);
    $laporan->setDeskripsi($deskripsi);
    $laporan->setTanggal($tanggal);

    if ($laporan->update($id)) {
        echo json_encode(['success' => true, 'message' => 'Laporan berhasil diperbarui.']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Gagal memperbarui laporan.']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Terjadi kesalahan server: ' . $e->getMessage()]);
}