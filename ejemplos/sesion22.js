const btnAgregar = document.getElementById("agregarCarrito");
const btnEliminar = document.getElementById("eliminarItem");
const card = document.getElementById("card");

btnAgregar.addEventListener("click", (event) => {
    event.preventDefault();
    card.classList.add("border", "border-success", "shadow");
});

btnEliminar.addEventListener("click", (event) => {
    event.preventDefault();
    card.classList.remove("border", "border-success", "shadow");
});