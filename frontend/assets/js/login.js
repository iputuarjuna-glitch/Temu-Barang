
const formLogin = document.getElementById("formLogin");
const email = document.getElementById("email");
const password = document.getElementById("password");
const pesanError = document.getElementById("pesanError");

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (emailValue === "" || passwordValue === "") {
        pesanError.textContent = "Email dan password wajib diisi.";
        return;
    }

    if (passwordValue.length < 6) {
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    pesanError.style.color = "green";
    pesanError.textContent =
        "Form berhasil divalidasi. Login akan dihubungkan ke server PHP.";
});
