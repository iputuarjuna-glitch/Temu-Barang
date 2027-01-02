
const formLogin = document.getElementById("formLogin");
const email = document.getElementById("email");
const password = document.getElementById("password");
const pesanError = document.getElementById("pesanError");
const loginFields = [email, password];

function updateFieldState(field) {
    const value = field.value.trim();

    if (field.value === "") {
        field.removeAttribute("aria-invalid");
        return;
    }

    const isValid = value !== "" && field.checkValidity() &&
        (field !== password || value.length >= 6);

    field.setAttribute("aria-invalid", String(!isValid));
}

loginFields.forEach(function(field) {
    field.addEventListener("input", function() {
        updateFieldState(field);

        if (pesanError.textContent !== "") {
            pesanError.textContent = "";
            pesanError.style.removeProperty("color");
        }
    });
});

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();
    pesanError.style.removeProperty("color");

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    loginFields.forEach(updateFieldState);

    if (emailValue === "" || passwordValue === "") {
        pesanError.textContent = "Email dan password wajib diisi.";
        loginFields
            .filter(function(field) {
                return field.value.trim() === "";
            })
            .forEach(function(field) {
                field.setAttribute("aria-invalid", "true");
            });
        return;
    }

    if (passwordValue.length < 6) {
        password.setAttribute("aria-invalid", "true");
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    loginFields.forEach(function(field) {
        field.setAttribute("aria-invalid", "false");
    });

    pesanError.style.color = "green";
    pesanError.textContent =
        "Form berhasil divalidasi. Login akan dihubungkan ke server PHP.";
});
