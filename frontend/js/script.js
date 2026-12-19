
// Menampilkan tahun otomatis pada footer
const tahunSekarang = new Date().getFullYear();
document.getElementById("tahun").textContent = tahunSekarang;

// Mengambil elemen HTML
const formLaporan = document.getElementById("formLaporan");
const daftarLaporan = document.getElementById("daftarLaporan");

// Mengambil data laporan dari LocalStorage
let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

// Fungsi membuat kartu laporan
function tampilkanLaporan(data) {
    const kartu = document.createElement("div");
    kartu.classList.add("report-card");

    const judul = document.createElement("h3");
    judul.textContent = data.nama;

    const status = document.createElement("p");
    status.textContent = "Status: Barang " + data.status;

    const lokasi = document.createElement("p");
    lokasi.textContent = "Lokasi: " + data.lokasi;

    const deskripsi = document.createElement("p");
deskripsi.textContent = "Deskripsi: " + (data.deskripsi || "-");

const tanggal = document.createElement("p");
tanggal.textContent = "Tanggal: " + (data.tanggal || "-");



    // Tombol detail
    const tombolDetail = document.createElement("button");
    tombolDetail.textContent = "Lihat Detail";
    tombolDetail.classList.add("detail-button");

    tombolDetail.addEventListener("click", function() {
        document.getElementById("detailNama").textContent = data.nama;
        document.getElementById("detailStatus").textContent =
            "Barang " + data.status;
        document.getElementById("detailLokasi").textContent = data.lokasi;

        document.getElementById("modalDetail").style.display = "flex";

        document.getElementById("detailDeskripsi").textContent =
    data.deskripsi || "-";

document.getElementById("detailTanggal").textContent =
    data.tanggal || "-";
    });

    kartu.append(
    judul,
    status,
    lokasi,
    deskripsi,
    tanggal,
    tombolDetail
);

    daftarLaporan.prepend(kartu);
}

// Menampilkan laporan yang tersimpan
dataLaporan.forEach(function(data) {
    tampilkanLaporan(data);
});

// Menambahkan laporan baru
formLaporan.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document
        .getElementById("namaBarang").value.trim();

    const status = document
        .getElementById("statusBarang").value;

    const lokasi = document
        .getElementById("lokasiBarang").value.trim();

    const deskripsi = document
        .getElementById("deskripsi").value.trim();

    const tanggal = document
    .getElementById("tanggal").value;

    // Membuat objek laporan
    const laporanBaru = {
    nama: nama,
    status: status,
    lokasi: lokasi,
    deskripsi: deskripsi,
    tanggal: tanggal
    };

    // Menyimpan laporan ke array
    dataLaporan.push(laporanBaru);

    // Menyimpan data ke LocalStorage
    localStorage.setItem(
        "laporanBarang",
        JSON.stringify(dataLaporan)
    );

    // Menampilkan laporan baru
    tampilkanLaporan(laporanBaru);

    // Mengosongkan form
    formLaporan.reset();

    alert("Laporan berhasil ditambahkan!");
});



// Fitur pencarian dan filter laporan
const pencarianLaporan = document.getElementById("pencarianLaporan");
const filterStatus = document.getElementById("filterStatus");

// Fungsi pencarian dan filter
function filterLaporan() {

    const kataKunci = pencarianLaporan.value.toLowerCase();
    const statusDipilih = filterStatus.value;

    const semuaKartu = document.querySelectorAll(
        "#daftarLaporan .report-card"
    );

    semuaKartu.forEach(function(kartu) {

        const namaBarang = kartu.querySelector("h3")
            .textContent.toLowerCase();

        const informasiStatus = kartu.querySelectorAll("p")[0]
            .textContent;

        const cocokNama = namaBarang.includes(kataKunci);

        const cocokStatus = statusDipilih === "" ||
            informasiStatus.includes("Barang " + statusDipilih);

        if (cocokNama && cocokStatus) {
            kartu.style.display = "block";
        } else {
            kartu.style.display = "none";
        }

    });
}

// Jalankan filter ketika pengguna mengetik
pencarianLaporan.addEventListener("input", filterLaporan);

// Jalankan filter ketika pengguna memilih status
filterStatus.addEventListener("change", filterLaporan);

// Menutup modal detail
const modalDetail = document.getElementById("modalDetail");
const tutupDetail = document.getElementById("tutupDetail");

// Tombol tutup
tutupDetail.addEventListener("click", function(event) {
    event.preventDefault();

    modalDetail.style.display = "none";
});

// Menutup modal ketika klik area luar
modalDetail.addEventListener("click", function(event) {
    if (event.target === modalDetail) {
        modalDetail.style.display = "none";
    }
});