<?php

class User {
    private ?PDO $conn;
    private string $tableName = "users";

    private ?int $id = null;
    private string $nama;
    private string $email;
    private string $password;

    public function __construct(?PDO $db) {
        $this->conn = $db;
    }

    // Setter (Encapsulation)
    public function setNama(string $nama): void {
        $this->nama = htmlspecialchars(strip_tags(trim($nama)));
    }

    public function setEmail(string $email): void {
        $this->email = filter_var(trim($email), FILTER_SANITIZE_EMAIL);
    }

    public function setPassword(string $password): void {
        $this->password = password_hash($password, PASSWORD_BCRYPT);
    }

    // Getter
    public function getId(): ?int {
        return $this->id;
    }

    public function getNama(): string {
        return $this->nama;
    }

    public function getEmail(): string {
        return $this->email;
    }

    // Simpan user baru (Registrasi)
    public function register(): bool {
        if (!$this->conn) {
            return false;
        }

        $query = "INSERT INTO {$this->tableName} (nama, email, password) VALUES (:nama, :email, :password)";
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":nama", $this->nama);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);

        return $stmt->execute();
    }

    // Cek login user
    public function login(string $email, string $plainPassword): bool {
        if (!$this->conn) {
            return false;
        }

        $query = "SELECT id, nama, email, password FROM {$this->tableName} WHERE email = :email LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":email", $email);
        $stmt->execute();

        $row = $stmt->fetch();
        if ($row && password_verify($plainPassword, $row["password"])) {
            $this->id = (int) $row["id"];
            $this->nama = $row["nama"];
            $this->email = $row["email"];
            return true;
        }

        return false;
    }
}