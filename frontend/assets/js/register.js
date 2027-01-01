
const formRegister = document.getElementById("formRegister");

const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");
const konfirmasiPassword = document.getElementById("konfirmasiPassword");
const pesanError = document.getElementById("pesanError");

formRegister.addEventListener("submit", function(event) {
    event.preventDefault();

    const namaValue = nama.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const konfirmasiValue = konfirmasiPassword.value;

    if (namaValue === "") {
        pesanError.textContent = "Nama lengkap wajib diisi.";
        return;
    }

    if (emailValue === "") {
        pesanError.textContent = "Email wajib diisi.";
        return;
    }

    if (passwordValue.length < 6) {
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    if (passwordValue !== konfirmasiValue) {
        pesanError.textContent = "Konfirmasi password tidak sama.";
        return;
    }

    pesanError.style.color = "green";
    pesanError.textContent =
        "Pendaftaran berhasil divalidasi. Data akan dihubungkan ke server PHP.";
});
