let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

const totalLaporan = document.getElementById("totalLaporan");
const barangHilang = document.getElementById("barangHilang");
const barangDitemukan = document.getElementById("barangDitemukan");

const jumlahTotal = dataLaporan.length;

const jumlahHilang = dataLaporan.filter(function(laporan) {
    return laporan.status === "Hilang";
}).length;

const jumlahDitemukan = dataLaporan.filter(function(laporan) {
    return laporan.status === "Ditemukan";
}).length;

totalLaporan.textContent = jumlahTotal;
barangHilang.textContent = jumlahHilang;
barangDitemukan.textContent = jumlahDitemukan;

const tabelLaporanBody = document.getElementById("tabelLaporanBody");
const cariLaporanDashboard = document.getElementById("cariLaporanDashboard");
const filterStatusDashboard = document.getElementById("filterStatusDashboard");
const resetFilterDashboard = document.getElementById("resetFilterDashboard");

function renderTabelLaporan(daftar, adaFilterAktif) {
    if (!tabelLaporanBody) {
        return;
    }

    tabelLaporanBody.textContent = "";

    if (!daftar.length) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.className = "table-empty";
        emptyCell.textContent = adaFilterAktif
            ? "Tidak ada laporan yang sesuai pencarian atau filter."
            : "Belum ada laporan barang tercatat.";
        emptyRow.appendChild(emptyCell);
        tabelLaporanBody.appendChild(emptyRow);
        return;
    }

    daftar.forEach(function(laporan, index) {
        const row = document.createElement("tr");

        const noCell = document.createElement("td");
        noCell.textContent = String(index + 1);

        const namaCell = document.createElement("td");
        namaCell.textContent = laporan.nama || "-";

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        const isDitemukan = laporan.status === "Ditemukan";
        badge.className = "status-badge " + (isDitemukan ? "status-badge--found" : "status-badge--lost");
        badge.textContent = laporan.status ? "Barang " + laporan.status : "-";
        statusCell.appendChild(badge);

        const lokasiCell = document.createElement("td");
        lokasiCell.textContent = laporan.lokasi || "-";

        const tanggalCell = document.createElement("td");
        tanggalCell.textContent = laporan.tanggal || "-";

        row.appendChild(noCell);
        row.appendChild(namaCell);
        row.appendChild(statusCell);
        row.appendChild(lokasiCell);
        row.appendChild(tanggalCell);
        tabelLaporanBody.appendChild(row);
    });
}

function terapkanFilterTabel() {
    const kataKunci = cariLaporanDashboard
        ? cariLaporanDashboard.value.trim().toLowerCase()
        : "";
    const statusDipilih = filterStatusDashboard
        ? filterStatusDashboard.value
        : "";
    const adaFilterAktif = kataKunci !== "" || statusDipilih !== "";

    const hasilFilter = dataLaporan.filter(function(laporan) {
        const nama = (laporan.nama || "").toLowerCase();
        const lokasi = (laporan.lokasi || "").toLowerCase();
        const cocokKataKunci =
            kataKunci === "" ||
            nama.includes(kataKunci) ||
            lokasi.includes(kataKunci);
        const cocokStatus =
            statusDipilih === "" || laporan.status === statusDipilih;

        return cocokKataKunci && cocokStatus;
    });

    renderTabelLaporan(hasilFilter, adaFilterAktif);
}

if (cariLaporanDashboard) {
    cariLaporanDashboard.addEventListener("input", terapkanFilterTabel);
}

if (filterStatusDashboard) {
    filterStatusDashboard.addEventListener("change", terapkanFilterTabel);
}

if (resetFilterDashboard) {
    resetFilterDashboard.addEventListener("click", function() {
        if (cariLaporanDashboard) {
            cariLaporanDashboard.value = "";
        }
        if (filterStatusDashboard) {
            filterStatusDashboard.value = "";
        }
        terapkanFilterTabel();
    });
}

terapkanFilterTabel();

const sidebar = document.getElementById("dashboardSidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarClose = document.getElementById("sidebarClose");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarLinks = document.querySelectorAll(".sidebar-link");

function setSidebarOpen(isOpen) {
    if (!sidebar || !sidebarToggle || !sidebarBackdrop) {
        return;
    }

    sidebar.classList.toggle("open", isOpen);
    sidebarToggle.setAttribute("aria-expanded", String(isOpen));
    sidebarBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
}

if (sidebarToggle) {
    sidebarToggle.addEventListener("click", function() {
        const isOpen = sidebar && sidebar.classList.contains("open");
        setSidebarOpen(!isOpen);
    });
}

if (sidebarClose) {
    sidebarClose.addEventListener("click", function() {
        setSidebarOpen(false);
    });
}

if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", function() {
        setSidebarOpen(false);
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && sidebar && sidebar.classList.contains("open")) {
        setSidebarOpen(false);
    }
});

sidebarLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        sidebarLinks.forEach(function(item) {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
        setSidebarOpen(false);
    });
});
