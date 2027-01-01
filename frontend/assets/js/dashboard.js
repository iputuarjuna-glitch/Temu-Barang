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
