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

function setSidebarOpen(isOpen, restoreFocus) {
    if (!sidebar || !sidebarToggle || !sidebarBackdrop) {
        return;
    }

    sidebar.classList.toggle("open", isOpen);
    sidebarToggle.setAttribute("aria-expanded", String(isOpen));
    sidebarBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (isOpen && sidebarClose && window.innerWidth <= 992) {
        sidebarClose.focus();
    } else if (!isOpen && restoreFocus) {
        sidebarToggle.focus();
    }
}

if (sidebarToggle) {
    sidebarToggle.addEventListener("click", function() {
        const isOpen = sidebar && sidebar.classList.contains("open");
        setSidebarOpen(!isOpen, false);
    });
}

if (sidebarClose) {
    sidebarClose.addEventListener("click", function() {
        setSidebarOpen(false, true);
    });
}

if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", function() {
        setSidebarOpen(false, true);
    });
}

window.addEventListener("resize", function() {
    if (window.innerWidth > 992 && sidebar && sidebar.classList.contains("open")) {
        setSidebarOpen(false, false);
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && sidebar && sidebar.classList.contains("open")) {
        setSidebarOpen(false, true);
    }
    if (event.key === "Escape" && notificationPanel && !notificationPanel.hidden) {
        setNotificationOpen(false);
    }
});

const notificationToggle = document.getElementById("notificationToggle");
const notificationPanel = document.getElementById("notificationPanel");
const notificationBadge = document.getElementById("notificationBadge");
const notificationList = document.getElementById("notificationList");
const markAllReadBtn = document.getElementById("markAllReadBtn");

let dataNotifikasi = JSON.parse(
    localStorage.getItem("notifikasiTemuBarang")
) || [];

function setNotificationOpen(isOpen) {
    if (!notificationPanel || !notificationToggle) {
        return;
    }

    notificationPanel.hidden = !isOpen;
    notificationToggle.setAttribute("aria-expanded", String(isOpen));
}

function renderNotifikasi() {
    if (!notificationList || !notificationBadge || !markAllReadBtn) {
        return;
    }

    const belumDibaca = dataNotifikasi.filter(function(item) {
        return !item.dibaca;
    }).length;

    notificationBadge.textContent = String(belumDibaca);
    notificationBadge.hidden = belumDibaca === 0;
    markAllReadBtn.hidden = belumDibaca === 0;

    notificationList.textContent = "";

    if (!dataNotifikasi.length) {
        const emptyWrap = document.createElement("div");
        emptyWrap.className = "notification-empty";

        const iconWrap = document.createElement("span");
        iconWrap.className = "notification-empty-icon";
        iconWrap.setAttribute("aria-hidden", "true");

        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "22");
        svg.setAttribute("height", "22");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        const path1 = document.createElementNS(svgNS, "path");
        path1.setAttribute("d", "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9");
        const path2 = document.createElementNS(svgNS, "path");
        path2.setAttribute("d", "M13.73 21a2 2 0 0 1-3.46 0");
        svg.appendChild(path1);
        svg.appendChild(path2);
        iconWrap.appendChild(svg);

        const emptyTitle = document.createElement("p");
        emptyTitle.className = "notification-empty-title";
        emptyTitle.textContent = "Belum Ada Notifikasi";

        const emptyDesc = document.createElement("p");
        emptyDesc.className = "notification-empty-desc";
        emptyDesc.textContent = "Semua pembaruan terkait laporan Anda akan muncul di sini.";

        emptyWrap.appendChild(iconWrap);
        emptyWrap.appendChild(emptyTitle);
        emptyWrap.appendChild(emptyDesc);
        notificationList.appendChild(emptyWrap);
        return;
    }

    dataNotifikasi.forEach(function(item, index) {
        const row = document.createElement("div");
        row.className = "notification-item" + (item.dibaca ? "" : " notification-item--unread");
        row.setAttribute("role", "button");
        row.setAttribute("tabindex", "0");

        const iconBox = document.createElement("span");
        iconBox.className = "notification-item-icon";
        iconBox.setAttribute("aria-hidden", "true");

        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "16");
        svg.setAttribute("height", "16");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9");
        svg.appendChild(path);
        iconBox.appendChild(svg);

        const body = document.createElement("div");
        body.className = "notification-item-body";

        const title = document.createElement("p");
        title.className = "notification-item-title";
        title.textContent = item.judul || "Notifikasi";

        const desc = document.createElement("p");
        desc.className = "notification-item-desc";
        desc.textContent = item.deskripsi || "";

        const time = document.createElement("span");
        time.className = "notification-item-time";
        time.textContent = item.waktu || "";

        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(time);

        row.appendChild(iconBox);
        row.appendChild(body);

        if (!item.dibaca) {
            const dot = document.createElement("span");
            dot.className = "notification-item-dot";
            dot.setAttribute("aria-hidden", "true");
            row.appendChild(dot);
        }

        function tandaiNotifikasiDibaca() {
            dataNotifikasi[index].dibaca = true;
            localStorage.setItem("notifikasiTemuBarang", JSON.stringify(dataNotifikasi));
            renderNotifikasi();
        }

        row.addEventListener("click", tandaiNotifikasiDibaca);
        row.addEventListener("keydown", function(event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                tandaiNotifikasiDibaca();
            }
        });

        notificationList.appendChild(row);
    });
}

if (notificationToggle) {
    notificationToggle.addEventListener("click", function(event) {
        event.stopPropagation();
        const isOpen = notificationPanel && !notificationPanel.hidden;
        setNotificationOpen(!isOpen);
    });
}

if (markAllReadBtn) {
    markAllReadBtn.addEventListener("click", function() {
        dataNotifikasi = dataNotifikasi.map(function(item) {
            return Object.assign({}, item, { dibaca: true });
        });
        localStorage.setItem("notifikasiTemuBarang", JSON.stringify(dataNotifikasi));
        renderNotifikasi();
    });
}

document.addEventListener("click", function(event) {
    if (
        notificationPanel &&
        !notificationPanel.hidden &&
        !notificationPanel.contains(event.target) &&
        notificationToggle &&
        !notificationToggle.contains(event.target)
    ) {
        setNotificationOpen(false);
    }
});

renderNotifikasi();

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
