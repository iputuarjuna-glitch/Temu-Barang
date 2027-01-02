<?php

session_start();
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
$email = trim($input["email"] ?? $_POST["email"] ?? "");
$password = $input["password"] ?? $_POST["password"] ?? "";

if ($email === "" || $password === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Email dan password wajib diisi."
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

if ($user->login($email, $password)) {
    $_SESSION["user_id"] = $user->getId();
    $_SESSION["user_nama"] = $user->getNama();
    $_SESSION["user_email"] = $user->getEmail();

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "Login berhasil.",
        "user" => [
            "id" => $user->getId(),
            "nama" => $user->getNama(),
            "email" => $user->getEmail()
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Email atau password salah."
    ]);
}