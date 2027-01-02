<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, DELETE');

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/Laporan.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan.']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
$id = intval($input['id'] ?? $_GET['id'] ?? 0);

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID laporan tidak valid.']);
    exit;
}

try {
    $database = new Database();
    $db = $database->getConnection();
    $laporan = new Laporan($db);

    $data = $laporan->getById($id);
    if (!$data) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Laporan tidak ditemukan.']);
        exit;
    }

    if ($laporan->hapus($id)) {
        // Hapus file foto jika ada di folder uploads
        if (!empty($data['foto'])) {
            $pathFoto = __DIR__ . '/../uploads/' . $data['foto'];
            if (file_exists($pathFoto)) {
                unlink($pathFoto);
            }
        }
        echo json_encode(['success' => true, 'message' => 'Laporan berhasil dihapus.']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Gagal menghapus laporan.']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Terjadi kesalahan server: ' . $e->getMessage()]);
}