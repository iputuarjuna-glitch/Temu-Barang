<?php

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/../config/Database.php";
require_once __DIR__ . "/Laporan.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan."
    ]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);
$nama = trim($input["nama"] ?? $_POST["nama"] ?? "");
$status = trim($input["status"] ?? $_POST["status"] ?? "");
$lokasi = trim($input["lokasi"] ?? $_POST["lokasi"] ?? "");
$deskripsi = trim($input["deskripsi"] ?? $_POST["deskripsi"] ?? "");
$tanggal = trim($input["tanggal"] ?? $_POST["tanggal"] ?? "");

if ($nama === "" || $status === "" || $lokasi === "" || $deskripsi === "" || $tanggal === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Semua field laporan barang wajib diisi."
    ]);
    exit;
}

$database = new Database();
$db = $database->getConnection();

if (!$db) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal terhubung ke database."
    ]);
    exit;
}

$laporan = new Laporan($db, $nama, $status, $lokasi, $deskripsi, $tanggal);

if ($laporan->create()) {
    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "Laporan barang berhasil ditambahkan.",
        "info" => $laporan->getInfoSingkat()
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal menyimpan laporan barang."
    ]);
}