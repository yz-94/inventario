// 🔐 Verificar sesión
const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
  window.location.href = "index.html";
}

document.getElementById("infoUsuario").textContent =
  "Usuario: " + usuarioActivo.username + " | Rol: " + usuarioActivo.rol;


// 📦 Datos
let productos = JSON.parse(localStorage.getItem("productos")) || [];
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

const tabla = document.getElementById("tablaMovimientos");
const modal = new bootstrap.Modal(document.getElementById("modalMovimiento"));

const productoSelect = document.getElementById("productoSelect");
const tipoSelect = document.getElementById("tipo");
const cantidadInput = document.getElementById("cantidad");

const btnNuevoMovimiento = document.getElementById("btnNuevoMovimiento");
const btnGuardarMovimiento = document.getElementById("btnGuardarMovimiento");


// 🔄 Render movimientos
function renderMovimientos() {

  tabla.innerHTML = "";

  movimientos.forEach(mov => {

    const producto = productos.find(p => p.id === mov.productoId);

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${producto ? producto.nombre : "Producto eliminado"}</td>
      <td>${mov.tipo}</td>
      <td>${mov.cantidad}</td>
      <td>${new Date(mov.fecha).toLocaleString()}</td>
      <td>${mov.usuario}</td>
    `;

    tabla.appendChild(fila);
  });
}

renderMovimientos();


// 🔄 Cargar productos en select
function cargarProductos() {

  productoSelect.innerHTML = "";

  productos.forEach(prod => {
    const option = document.createElement("option");
    option.value = prod.id;
    option.textContent = `${prod.nombre} (Stock: ${prod.stock})`;
    productoSelect.appendChild(option);
  });
}


// ➕ Abrir modal
btnNuevoMovimiento.addEventListener("click", () => {

  if (productos.length === 0) {
    alert("No hay productos registrados");
    return;
  }

  cargarProductos();
  cantidadInput.value = "";
  tipoSelect.value = "entrada";

  modal.show();
});


// 💾 Guardar movimiento
btnGuardarMovimiento.addEventListener("click", () => {

  const productoId = productoSelect.value;
  const tipo = tipoSelect.value;
  const cantidad = parseInt(cantidadInput.value);

  const producto = productos.find(p => p.id === productoId);

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Cantidad inválida");
    return;
  }

  // 🔒 Control de stock
  if (tipo === "salida") {

    if (producto.stock < cantidad) {
      alert("Stock insuficiente");
      return;
    }

    producto.stock -= cantidad;

  } else {
    producto.stock += cantidad;
  }

  const nuevoMovimiento = {
    id: "mov-" + Date.now(),
    productoId,
    tipo,
    cantidad,
    fecha: new Date().toISOString(),
    usuario: usuarioActivo.username
  };

  movimientos.push(nuevoMovimiento);

  localStorage.setItem("productos", JSON.stringify(productos));
  localStorage.setItem("movimientos", JSON.stringify(movimientos));

  modal.hide();
  renderMovimientos();

  alert("Movimiento registrado correctamente");
});