
const tahunSekarang = new Date().getFullYear();
document.getElementById("tahun").textContent = tahunSekarang;

const formLaporan = document.getElementById("formLaporan");
const daftarLaporan = document.getElementById("daftarLaporan");

let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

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

        elemenPemicuModal = tombolDetail;
        if (tutupDetailHeader) {
            tutupDetailHeader.focus();
        } else if (tutupDetail) {
            tutupDetail.focus();
        }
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

dataLaporan.forEach(function(data) {
    tampilkanLaporan(data);
});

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

    const laporanBaru = {
    nama: nama,
    status: status,
    lokasi: lokasi,
    deskripsi: deskripsi,
    tanggal: tanggal
    };

    dataLaporan.push(laporanBaru);

    localStorage.setItem(
        "laporanBarang",
        JSON.stringify(dataLaporan)
    );

    tampilkanLaporan(laporanBaru);

    formLaporan.reset();

    alert("Laporan berhasil ditambahkan!");
});



const pencarianLaporan = document.getElementById("pencarianLaporan");
const filterStatus = document.getElementById("filterStatus");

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

pencarianLaporan.addEventListener("input", filterLaporan);

filterStatus.addEventListener("change", filterLaporan);

const modalDetail = document.getElementById("modalDetail");
const tutupDetail = document.getElementById("tutupDetail");
const tutupDetailHeader = document.getElementById("tutupDetailHeader");
let elemenPemicuModal = null;

function tutupModalDetail() {
    if (modalDetail) {
        modalDetail.style.display = "none";
    }
    if (elemenPemicuModal && typeof elemenPemicuModal.focus === "function") {
        elemenPemicuModal.focus();
        elemenPemicuModal = null;
    }
}

tutupDetail.addEventListener("click", function(event) {
    event.preventDefault();
    tutupModalDetail();
});

if (tutupDetailHeader) {
    tutupDetailHeader.addEventListener("click", function(event) {
        event.preventDefault();
        tutupModalDetail();
    });
}

modalDetail.addEventListener("click", function(event) {
    if (event.target === modalDetail) {
        tutupModalDetail();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modalDetail && modalDetail.style.display === "flex") {
        tutupModalDetail();
    }
});