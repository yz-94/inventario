if (!localStorage.getItem("productos")) {
localStorage.setItem("productos", JSON.stringify([]));
}

if (!localStorage.getItem("movimientos")) {
localStorage.setItem("movimientos", JSON.stringify([]));
}
