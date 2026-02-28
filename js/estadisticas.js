// 🔐 Verificar sesión
const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    window.location.href = "index.html";
}

// 🔒 Solo admin puede ver estadísticas
if (usuarioActivo.rol !== "admin") {
    alert("Acceso denegado");
    window.location.href = "dashboard.html";
}

document.getElementById("infoUsuario").textContent =
    "Usuario: " + usuarioActivo.username + " | Rol: " + usuarioActivo.rol;


// 📦 Obtener datos
const productos = JSON.parse(localStorage.getItem("productos")) || [];
const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];


// 🔢 Total productos
document.getElementById("totalProductos").textContent = productos.length;


// 🔢 Total movimientos
document.getElementById("totalMovimientos").textContent = movimientos.length;


// ⚠ Productos bajo stock
const productosBajoStock = productos.filter(p => p.stock <= p.stockMinimo);
document.getElementById("bajoStock").textContent = productosBajoStock.length;


// 🏆 Producto con más movimientos
let contador = {};

movimientos.forEach(mov => {
    contador[mov.productoId] = (contador[mov.productoId] || 0) + mov.cantidad;
});

let productoTopId = null;
let max = 0;

for (let id in contador) {
    if (contador[id] > max) {
        max = contador[id];
        productoTopId = id;
    }
}

const productoTop = productos.find(p => p.id === productoTopId);

document.getElementById("productoTop").textContent =
    productoTop ? productoTop.nombre : "Ninguno";