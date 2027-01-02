<?php

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/../config/Database.php";
require_once __DIR__ . "/Laporan.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan."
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

$status = isset($_GET["status"]) ? trim($_GET["status"]) : null;
$laporan = new Laporan($db);
$data = $laporan->getAll($status);

http_response_code(200);
echo json_encode([
    "success" => true,
    "total" => count($data),
    "data" => $data
]);