<?php

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/../config/Database.php";
require_once __DIR__ . "/User.php";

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
$email = trim($input["email"] ?? $_POST["email"] ?? "");
$password = $input["password"] ?? $_POST["password"] ?? "";

if ($nama === "" || $email === "" || strlen($password) < 6) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Nama, email, dan password (minimal 6 karakter) wajib diisi."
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

$user = new User($db);
$user->setNama($nama);
$user->setEmail($email);
$user->setPassword($password);

try {
    if ($user->register()) {
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "Registrasi berhasil. Silakan login."
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Gagal menyimpan data pengguna."
        ]);
    }
} catch (PDOException $e) {
    http_response_code(409);
    echo json_encode([
        "success" => false,
        "message" => "Email sudah terdaftar."
    ]);
}