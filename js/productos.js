// 🔐 Verificar sesión
const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    window.location.href = "index.html";
}

document.getElementById("infoUsuario").textContent =
    "Usuario: " + usuarioActivo.username + " | Rol: " + usuarioActivo.rol;


// 📦 Productos
let productos = JSON.parse(localStorage.getItem("productos")) || [];

const tabla = document.getElementById("tablaProductos");
const modal = new bootstrap.Modal(document.getElementById("modalProducto"));

const productoIdInput = document.getElementById("productoId");
const nombreInput = document.getElementById("nombre");
const categoriaInput = document.getElementById("categoria");
const precioInput = document.getElementById("precio");
const stockInput = document.getElementById("stock");
const stockMinimoInput = document.getElementById("stockMinimo");

const btnGuardar = document.getElementById("btnGuardar");
const btnNuevo = document.getElementById("btnNuevo");


// 🔄 Render
function renderProductos() {

    tabla.innerHTML = "";

    productos.forEach(producto => {

        const fila = document.createElement("tr");

        if (producto.stock <= producto.stockMinimo) {
            fila.classList.add("table-danger");
        }

        fila.innerHTML = `
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>$${producto.precio}</td>
            <td>${producto.stock}</td>
            <td>${producto.stockMinimo}</td>
            <td>
                <button class="btn btn-outline-warning btn-sm" onclick="editarProducto('${producto.id}')">
                    Editar
                </button>
                ${usuarioActivo.rol === "admin"
                    ? `<button class="btn btn-outline-danger btn-sm" onclick="eliminarProducto('${producto.id}')">
                        Eliminar
                      </button>`
                    : ""
                }
            </td>
        `;

        tabla.appendChild(fila);
    });
}

renderProductos();


// ➕ Nuevo
btnNuevo.addEventListener("click", () => {

    productoIdInput.value = "";
    nombreInput.value = "";
    categoriaInput.value = "";
    precioInput.value = "";
    stockInput.value = "";
    stockMinimoInput.value = "";

    document.getElementById("tituloModal").textContent = "Nuevo Producto";

    modal.show();
});


// 💾 Guardar
btnGuardar.addEventListener("click", () => {

    const id = productoIdInput.value;
    const nombre = nombreInput.value.trim();
    const categoria = categoriaInput.value.trim();
    const precio = parseFloat(precioInput.value);
    const stock = parseInt(stockInput.value);
    const stockMinimo = parseInt(stockMinimoInput.value);

    if (!nombre || !categoria || isNaN(precio) || isNaN(stock) || isNaN(stockMinimo)) {
        alert("Todos los campos son obligatorios.");
        return;
    }

    if (id) {
        // Editar
        const producto = productos.find(p => p.id === id);
        producto.nombre = nombre;
        producto.categoria = categoria;
        producto.precio = precio;
        producto.stock = stock;
        producto.stockMinimo = stockMinimo;
    } else {
        // Crear
        productos.push({
            id: "prod-" + Date.now(),
            nombre,
            categoria,
            precio,
            stock,
            stockMinimo,
            fechaCreacion: new Date().toISOString()
        });
    }

    localStorage.setItem("productos", JSON.stringify(productos));
    modal.hide();
    renderProductos();
});


// ✏ Editar
function editarProducto(id) {

    const producto = productos.find(p => p.id === id);

    productoIdInput.value = producto.id;
    nombreInput.value = producto.nombre;
    categoriaInput.value = producto.categoria;
    precioInput.value = producto.precio;
    stockInput.value = producto.stock;
    stockMinimoInput.value = producto.stockMinimo;

    document.getElementById("tituloModal").textContent = "Editar Producto";

    modal.show();
}


// ❌ Eliminar
function eliminarProducto(id) {

    if (usuarioActivo.rol !== "admin") return;

    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    productos = productos.filter(p => p.id !== id);

    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos();
}