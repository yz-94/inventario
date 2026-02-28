const usuarios = [
    {
        username: "admin",
        password: "123",
        rol: "admin"
    },
    {
        username: "empleado",
        password: "123",
        rol: "empleado"
    }
];

const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorDiv = document.getElementById("error");

    const usuarioEncontrado = usuarios.find(user =>
        user.username === username && user.password === password
    );

    if (usuarioEncontrado) {

        localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));

        window.location.href = "dashboard.html";

    } else {
        errorDiv.textContent = "Usuario o contraseña incorrectos";
    }
});