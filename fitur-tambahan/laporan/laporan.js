
const KEY = "laporanBarang";

const params = new URLSearchParams(window.location.search);
const form = document.getElementById("formEdit");
const notice = document.getElementById("notifikasi");

function ambilLaporan() {
    try {
        const data = JSON.parse(localStorage.getItem(KEY)) || [];
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function simpanLaporan(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
}

function pesan(teks, tipe) {
    notice.textContent = teks;
    notice.className = "notice " + tipe;
}

let laporan = ambilLaporan();

laporan.forEach(item => {
    if (!item.id) {
        item.id = "lap-" + Date.now() + Math.random().toString(36).slice(2);
    }
});

simpanLaporan(laporan);

const id = params.get("id");
const indexLama = Number(params.get("index"));

const index = id
    ? laporan.findIndex(item => String(item.id) === id)
    : indexLama;

if (!Number.isInteger(index) || index < 0 || !laporan[index]) {
    form.hidden = true;
    pesan("Laporan tidak ditemukan.", "error");
} else {
    const data = laporan[index];

    ["nama", "status", "lokasi", "deskripsi", "tanggal"].forEach(field => {
        document.getElementById(field).value = data[field] || "";
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const update = {
            nama: document.getElementById("nama").value.trim(),
            status: document.getElementById("status").value,
            lokasi: document.getElementById("lokasi").value.trim(),
            deskripsi: document.getElementById("deskripsi").value.trim(),
            tanggal: document.getElementById("tanggal").value
        };

        if (!update.nama || !update.status || !update.lokasi || !update.tanggal) {
            pesan("Lengkapi semua data wajib.", "error");
            return;
        }

        const terbaru = ambilLaporan();
        const posisi = terbaru.findIndex(item => String(item.id) === String(data.id));

        if (posisi < 0) {
            pesan("Laporan sudah tidak tersedia.", "error");
            return;
        }

        terbaru[posisi] = {
            ...terbaru[posisi],
            ...update
        };

        try {
            simpanLaporan(terbaru);
            pesan("Laporan berhasil diperbarui.", "success");

            setTimeout(() => {
                window.location.href = "../riwayat/riwayat.html";
            }, 700);
        } catch {
            pesan("Gagal menyimpan perubahan.", "error");
        }
    });
}