const tahunSekarang = new Date().getFullYear();
const elemenTahun = document.getElementById("tahun");
if (elemenTahun) {
    elemenTahun.textContent = tahunSekarang;
}

const formLaporan = document.getElementById("formLaporan");
const daftarLaporan = document.getElementById("daftarLaporan");
const pencarianLaporan = document.getElementById("pencarianLaporan");
const filterStatus = document.getElementById("filterStatus");
const modalDetail = document.getElementById("modalDetail");
const tutupDetail = document.getElementById("tutupDetail");
const tutupDetailHeader = document.getElementById("tutupDetailHeader");

let elemenPemicuModal = null;

if (daftarLaporan) {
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
            document.getElementById("detailDeskripsi").textContent =
                data.deskripsi || "-";
            document.getElementById("detailTanggal").textContent =
                data.tanggal || "-";

            if (modalDetail) {
                modalDetail.style.display = "flex";
            }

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

    if (formLaporan) {
        formLaporan.addEventListener("submit", function(event) {
            event.preventDefault();

            const nama = document.getElementById("namaBarang").value.trim();
            const status = document.getElementById("statusBarang").value;
            const lokasi = document.getElementById("lokasiBarang").value.trim();
            const deskripsi = document.getElementById("deskripsi").value.trim();
            const tanggal = document.getElementById("tanggal").value;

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
    }

    function filterLaporan() {
        const kataKunci = pencarianLaporan
            ? pencarianLaporan.value.toLowerCase()
            : "";
        const statusDipilih = filterStatus ? filterStatus.value : "";

        const semuaKartu = document.querySelectorAll(
            "#daftarLaporan .report-card"
        );

        semuaKartu.forEach(function(kartu) {
            const namaBarang = kartu.querySelector("h3").textContent.toLowerCase();
            const informasiStatus = kartu.querySelectorAll("p")[0].textContent;

            const cocokNama = namaBarang.includes(kataKunci);
            const cocokStatus =
                statusDipilih === "" ||
                informasiStatus.includes("Barang " + statusDipilih);

            kartu.style.display = (cocokNama && cocokStatus) ? "block" : "none";
        });
    }

    if (pencarianLaporan) {
        pencarianLaporan.addEventListener("input", filterLaporan);
    }

    if (filterStatus) {
        filterStatus.addEventListener("change", filterLaporan);
    }
}

function tutupModalDetail() {
    if (modalDetail) {
        modalDetail.style.display = "none";
    }
    if (elemenPemicuModal && typeof elemenPemicuModal.focus === "function") {
        elemenPemicuModal.focus();
        elemenPemicuModal = null;
    }
}

if (tutupDetail) {
    tutupDetail.addEventListener("click", function(event) {
        event.preventDefault();
        tutupModalDetail();
    });
}

if (tutupDetailHeader) {
    tutupDetailHeader.addEventListener("click", function(event) {
        event.preventDefault();
        tutupModalDetail();
    });
}

if (modalDetail) {
    modalDetail.addEventListener("click", function(event) {
        if (event.target === modalDetail) {
            tutupModalDetail();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modalDetail && modalDetail.style.display === "flex") {
        tutupModalDetail();
    }
});

// Update statistik pada halaman Beranda jika elemen tersedia
const homeTotalLaporan = document.getElementById("homeTotalLaporan");
const homeBarangHilang = document.getElementById("homeBarangHilang");
const homeBarangDitemukan = document.getElementById("homeBarangDitemukan");

if (homeTotalLaporan && homeBarangHilang && homeBarangDitemukan) {
    const semuaData = JSON.parse(localStorage.getItem("laporanBarang")) || [];
    homeTotalLaporan.textContent = String(semuaData.length);
    homeBarangHilang.textContent = String(
        semuaData.filter(function(item) {
            return item.status === "Hilang";
        }).length
    );
    homeBarangDitemukan.textContent = String(
        semuaData.filter(function(item) {
            return item.status === "Ditemukan";
        }).length
    );
}

// Logika perpindahan tab di halaman Laporan Barang
const tabDaftar = document.getElementById("tabDaftar");
const tabForm = document.getElementById("tabForm");
const panelDaftar = document.getElementById("panelDaftar");
const panelForm = document.getElementById("panelForm");

function aktifkanTab(tabAktif) {
    if (!tabDaftar || !tabForm || !panelDaftar || !panelForm) {
        return;
    }

    const tampilDaftar = tabAktif === "daftar";

    tabDaftar.classList.toggle("active", tampilDaftar);
    tabDaftar.setAttribute("aria-selected", String(tampilDaftar));
    panelDaftar.hidden = !tampilDaftar;

    tabForm.classList.toggle("active", !tampilDaftar);
    tabForm.setAttribute("aria-selected", String(!tampilDaftar));
    panelForm.hidden = tampilDaftar;
}

if (tabDaftar && tabForm) {
    tabDaftar.addEventListener("click", function() {
        aktifkanTab("daftar");
    });

    tabForm.addEventListener("click", function() {
        aktifkanTab("form");
    });
}

const inputFoto = document.getElementById("foto");
const previewContainer = document.getElementById("preview-container");
const previewFoto = document.getElementById("preview-foto");

if (inputFoto && previewContainer && previewFoto) {
    inputFoto.addEventListener("change", () => {
        const file = inputFoto.files[0];
        if (file) {
            previewFoto.src = URL.createObjectURL(file);
            previewContainer.style.display = "block";
        } else {
            previewFoto.src = "";
            previewContainer.style.display = "none";
        }
    });
}