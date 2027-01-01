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
totalLaporan.classList.remove("skeleton", "is-loading");
totalLaporan.removeAttribute("aria-hidden");
barangHilang.textContent = jumlahHilang;
barangHilang.classList.remove("skeleton", "is-loading");
barangHilang.removeAttribute("aria-hidden");
barangDitemukan.textContent = jumlahDitemukan;
barangDitemukan.classList.remove("skeleton", "is-loading");
barangDitemukan.removeAttribute("aria-hidden");

const summarySection = document.querySelector(".summary-section");
[totalLaporan, barangHilang, barangDitemukan].forEach(function(element) {
    element.classList.remove("is-loading");
    element.removeAttribute("aria-hidden");
});
summarySection.setAttribute("aria-busy", "false");

const tabelLaporanBody = document.getElementById("tabelLaporanBody");
const dashboardTable = document.querySelector(".dashboard-table");
const cariLaporanDashboard = document.getElementById("cariLaporanDashboard");
const filterStatusDashboard = document.getElementById("filterStatusDashboard");
const resetFilterDashboard = document.getElementById("resetFilterDashboard");

function buatIkonEmptyState(adaFilterAktif) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "26");
    svg.setAttribute("height", "26");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    if (adaFilterAktif) {
        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", "11");
        circle.setAttribute("cy", "11");
        circle.setAttribute("r", "8");
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", "21");
        line.setAttribute("y1", "21");
        line.setAttribute("x2", "16.65");
        line.setAttribute("y2", "16.65");
        svg.appendChild(circle);
        svg.appendChild(line);
        return svg;
    }

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z");
    const polyline = document.createElementNS(svgNS, "polyline");
    polyline.setAttribute("points", "14 2 14 8 20 8");
    const line1 = document.createElementNS(svgNS, "line");
    line1.setAttribute("x1", "16");
    line1.setAttribute("y1", "13");
    line1.setAttribute("x2", "8");
    line1.setAttribute("y2", "13");
    const line2 = document.createElementNS(svgNS, "line");
    line2.setAttribute("x1", "16");
    line2.setAttribute("y1", "17");
    line2.setAttribute("x2", "8");
    line2.setAttribute("y2", "17");
    svg.appendChild(path);
    svg.appendChild(polyline);
    svg.appendChild(line1);
    svg.appendChild(line2);
    return svg;
}

function resetPencarianDanFilter() {
    if (cariLaporanDashboard) {
        cariLaporanDashboard.value = "";
    }
    if (filterStatusDashboard) {
        filterStatusDashboard.value = "";
    }
    terapkanFilterTabel();
}

function renderTabelLaporan(daftar, adaFilterAktif) {
    if (!tabelLaporanBody) {
        return;
    }

    tabelLaporanBody.textContent = "";

    if (dashboardTable) {
        dashboardTable.classList.toggle("dashboard-table--empty", !daftar.length);
    }

    if (!daftar.length) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.className = "table-empty";

        const container = document.createElement("div");
        container.className = "empty-state";

        const iconWrap = document.createElement("span");
        iconWrap.className = "empty-state-icon";
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.appendChild(buatIkonEmptyState(adaFilterAktif));

        const title = document.createElement("h3");
        title.className = "empty-state-title";
        title.textContent = adaFilterAktif
            ? "Laporan Tidak Ditemukan"
            : "Belum Ada Laporan Barang";

        const desc = document.createElement("p");
        desc.className = "empty-state-description";
        desc.textContent = adaFilterAktif
            ? "Tidak ada laporan yang cocok dengan kata kunci atau filter status yang dipilih."
            : "Laporan barang hilang atau ditemukan yang Anda buat akan muncul di sini.";

        container.appendChild(iconWrap);
        container.appendChild(title);
        container.appendChild(desc);

        if (adaFilterAktif) {
            const resetBtn = document.createElement("button");
            resetBtn.type = "button";
            resetBtn.className = "empty-state-btn";
            resetBtn.textContent = "Reset Pencarian & Filter";
            resetBtn.addEventListener("click", resetPencarianDanFilter);
            container.appendChild(resetBtn);
        } else {
            const createLink = document.createElement("a");
            createLink.href = "index.html#lapor";
            createLink.className = "empty-state-btn";
            createLink.textContent = "Buat Laporan Baru";
            container.appendChild(createLink);
        }

        emptyCell.appendChild(container);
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
    resetFilterDashboard.addEventListener("click", resetPencarianDanFilter);
}

terapkanFilterTabel();
tabelLaporanBody.setAttribute("aria-busy", "false");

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
