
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
