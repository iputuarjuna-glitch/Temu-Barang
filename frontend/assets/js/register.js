
const formRegister = document.getElementById("formRegister");

const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");
const konfirmasiPassword = document.getElementById("konfirmasiPassword");
const pesanError = document.getElementById("pesanError");
const registerFields = [nama, email, password, konfirmasiPassword];

function isFieldValid(field) {
    const value = field.value;

    if (value.trim() === "" || !field.checkValidity()) {
        return false;
    }

    if (field === password) {
        return value.length >= 6;
    }

    if (field === konfirmasiPassword) {
        return value === password.value && password.value.length >= 6;
    }

    return true;
}

function updateFieldState(field) {
    if (field.value === "") {
        field.removeAttribute("aria-invalid");
        return;
    }

    field.setAttribute("aria-invalid", String(!isFieldValid(field)));
}

registerFields.forEach(function(field) {
    field.addEventListener("input", function() {
        updateFieldState(field);

        if (field === password) {
            updateFieldState(konfirmasiPassword);
        }

        if (pesanError.textContent !== "") {
            pesanError.textContent = "";
            pesanError.style.removeProperty("color");
        }
    });
});

formRegister.addEventListener("submit", function(event) {
    event.preventDefault();
    pesanError.style.removeProperty("color");

    const namaValue = nama.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const konfirmasiValue = konfirmasiPassword.value;
    registerFields.forEach(updateFieldState);

    if (namaValue === "") {
        nama.setAttribute("aria-invalid", "true");
        pesanError.textContent = "Nama lengkap wajib diisi.";
        return;
    }

    if (emailValue === "") {
        email.setAttribute("aria-invalid", "true");
        pesanError.textContent = "Email wajib diisi.";
        return;
    }

    if (passwordValue.length < 6) {
        password.setAttribute("aria-invalid", "true");
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    if (passwordValue !== konfirmasiValue) {
        password.setAttribute("aria-invalid", "true");
        konfirmasiPassword.setAttribute("aria-invalid", "true");
        pesanError.textContent = "Konfirmasi password tidak sama.";
        return;
    }

    registerFields.forEach(function(field) {
        field.setAttribute("aria-invalid", "false");
    });

    pesanError.style.color = "green";
    pesanError.textContent =
        "Pendaftaran berhasil divalidasi. Data akan dihubungkan ke server PHP.";
});
