function getCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}
function saveCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}
function renderizarCarrito() {
    const iva = 0.16;
    const carrito = getCarrito();
    const tbody = $("#tablaCarrito");
    const totalcarrito = $("#totalCompra");
    tbody.empty();

    let total = 0;

    carrito.forEach(item => {

        const subtotal = item.precio * item.cantidad * (1 + iva);
        const fila = `
        <tr>
            <td>${item.nombre}</td>
            <td><img src="${item.img}" alt="${item.nombre}" style="width: 60px; height: 60px;"></td>
            <td>${item.precio}</td>
            <td>${item.cantidad}</td>
            <td>${subtotal.toFixed(2)}</td>
        </tr>`;

        total += subtotal;

        tbody.append(fila);
    });

    totalcarrito.text(`${total.toFixed(2)}$`);
}
$(document).ready(()=> {
    renderizarCarrito();

    $("#vaciarCarrito").on("click", function() {
        localStorage.removeItem("carrito");
        renderizarCarrito();
    })
});
