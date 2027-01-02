<?php

class Barang {
    protected string $nama;
    protected string $lokasi;
    protected string $deskripsi;
    protected string $tanggal;

    public function __construct(
        string $nama = "",
        string $lokasi = "",
        string $deskripsi = "",
        string $tanggal = ""
    ) {
        $this->setNama($nama);
        $this->setLokasi($lokasi);
        $this->setDeskripsi($deskripsi);
        $this->setTanggal($tanggal);
    }

    // Setter (Encapsulation)
    public function setNama(string $nama): void {
        $this->nama = htmlspecialchars(strip_tags(trim($nama)));
    }

    public function setLokasi(string $lokasi): void {
        $this->lokasi = htmlspecialchars(strip_tags(trim($lokasi)));
    }

    public function setDeskripsi(string $deskripsi): void {
        $this->deskripsi = htmlspecialchars(strip_tags(trim($deskripsi)));
    }

    public function setTanggal(string $tanggal): void {
        $this->tanggal = trim($tanggal);
    }

    // Getter
    public function getNama(): string {
        return $this->nama;
    }

    public function getLokasi(): string {
        return $this->lokasi;
    }

    public function getDeskripsi(): string {
        return $this->deskripsi;
    }

    public function getTanggal(): string {
        return $this->tanggal;
    }

    // Method ringkasan yang bisa di-override oleh class turunan (Polymorphism)
    public function getInfoSingkat(): string {
        return "{$this->nama} - {$this->lokasi} ({$this->tanggal})";
    }
}