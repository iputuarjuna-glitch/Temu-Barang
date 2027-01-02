<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/Laporan.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan. Gunakan POST.']);
    exit;
}

// Ambil data dari form-data ($_POST)
$nama      = trim($_POST['nama'] ?? '');
$status    = trim($_POST['status'] ?? '');
$lokasi    = trim($_POST['lokasi'] ?? '');
$deskripsi = trim($_POST['deskripsi'] ?? '');
$tanggal   = trim($_POST['tanggal'] ?? date('Y-m-d'));

if ($nama === '' || $status === '' || $lokasi === '' || $deskripsi === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Semua field wajib diisi.']);
    exit;
}

// Proses upload foto (opsional)
$namaFileFoto = null;
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $fileTmp   = $_FILES['foto']['tmp_name'];
    $fileName  = $_FILES['foto']['name'];
    $fileSize  = $_FILES['foto']['size'];
    $ext       = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    $allowedExt = ['jpg', 'jpeg', 'png', 'webp'];
    $maxSize    = 2 * 1024 * 1024; // 2 MB

    if (!in_array($ext, $allowedExt)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Format foto harus JPG, JPEG, PNG, atau WEBP.']);
        exit;
    }

    if ($fileSize > $maxSize) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Ukuran foto maksimal 2 MB.']);
        exit;
    }

    $uploadDir = __DIR__ . '/../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $namaFileFoto = uniqid('barang_', true) . '.' . $ext;
    $tujuan = $uploadDir . $namaFileFoto;

    if (!move_uploaded_file($fileTmp, $tujuan)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Gagal menyimpan file foto.']);
        exit;
    }
}

try {
    $database = new Database();
    $db = $database->getConnection();

    $laporan = new Laporan($db);
    $laporan->setNama($nama);
    $laporan->setStatus($status);
    $laporan->setLokasi($lokasi);
    $laporan->setDeskripsi($deskripsi);
    $laporan->setTanggal($tanggal);
    $laporan->setFoto($namaFileFoto);

    if ($laporan->simpan()) {
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Laporan berhasil ditambahkan.',
            'foto'    => $namaFileFoto
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Gagal menyimpan laporan ke database.']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Terjadi kesalahan server: ' . $e->getMessage()]);
}