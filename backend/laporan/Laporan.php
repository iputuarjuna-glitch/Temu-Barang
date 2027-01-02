<?php

require_once __DIR__ . "/Barang.php";

class Laporan extends Barang {
    private ?PDO $conn;
    private string $tableName = "laporan_barang";

    private ?int $id = null;
    private string $status;

    public function __construct(
        ?PDO $db,
        string $nama = "",
        string $status = "",
        string $lokasi = "",
        string $deskripsi = "",
        string $tanggal = ""
    ) {
        parent::__construct($nama, $lokasi, $deskripsi, $tanggal);
        $this->conn = $db;
        $this->setStatus($status);
    }

    // Setter & Getter khusus Laporan
    public function setStatus(string $status): void {
        $statusBersih = htmlspecialchars(strip_tags(trim($status)));
        $this->status = in_array($statusBersih, ["Hilang", "Ditemukan"], true)
            ? $statusBersih
            : "Hilang";
    }

    public function getStatus(): string {
        return $this->status;
    }

    public function getId(): ?int {
        return $this->id;
    }

    // Polymorphism: Override method getInfoSingkat() dari class Barang
    public function getInfoSingkat(): string {
        return "[{$this->status}] " . parent::getInfoSingkat();
    }

    // Simpan laporan baru ke database
    public function create(): bool {
        if (!$this->conn) {
            return false;
        }

        $query = "INSERT INTO {$this->tableName} (nama, status, lokasi, deskripsi, tanggal)
                  VALUES (:nama, :status, :lokasi, :deskripsi, :tanggal)";
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":nama", $this->nama);
        $stmt->bindParam(":status", $this->status);
        $stmt->bindParam(":lokasi", $this->lokasi);
        $stmt->bindParam(":deskripsi", $this->deskripsi);
        $stmt->bindParam(":tanggal", $this->tanggal);

        return $stmt->execute();
    }

    // Ambil seluruh laporan (bisa difilter berdasarkan status)
    public function getAll(?string $filterStatus = null): array {
        if (!$this->conn) {
            return [];
        }

        if ($filterStatus && in_array($filterStatus, ["Hilang", "Ditemukan"], true)) {
            $query = "SELECT id, nama, status, lokasi, deskripsi, tanggal
                      FROM {$this->tableName}
                      WHERE status = :status
                      ORDER BY id DESC";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":status", $filterStatus);
            $stmt->execute();
        } else {
            $query = "SELECT id, nama, status, lokasi, deskripsi, tanggal
                      FROM {$this->tableName}
                      ORDER BY id DESC";
            $stmt = $this->conn->query($query);
        }

        return $stmt->fetchAll();
    }
}