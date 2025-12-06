const productos = [
  { sku: "G00-003-201", nombre: "HyperX Alloy Elite 2 RGB", precio: 182.08, img: "https://m.media-amazon.com/images/I/81r5QyI9goL.jpg" },
  { sku: "G00-003-202", nombre: "Corsair K70 PRO Mini Wireless", precio: 398, img: "https://www.visaovip.com/imagem/teclado/teclado-gamer-mecanico-redragon-k708-rgb-pro-flekact-pro-wireless-rgb-lcd-ingles-preto/2/700408.jpg?pfdrid_c=true" },
  { sku: "G00-003-203", nombre: "Redragon Dark Avenger K568", precio: 83, img: "https://th.bing.com/th/id/R.3f993e022910bbda9d60e537e00561dc?rik=IOLxj4u7M4abDg&pid=ImgRaw&r=0" },
  { sku: "G00-003-204", nombre: "Razer Huntsman V2 Analog", precio: 426.55, img: "https://cdn.iset.io/assets/00665/produtos/5571/thumb_500-500-teclado-gamer-razer-huntsman-v3-pro-tkl-edition-switch-razer-analog-optical-02.png" },
  { sku: "G00-003-205", nombre: "Logitech G502 X", precio: 85, img: "https://solant.com.gt/wp-content/uploads/2023/01/022565-4.jpg" },
  { sku: "G00-003-206", nombre: "Razer Basilisk V3", precio: 203.18, img: "https://m.media-amazon.com/images/I/71L-flqtTwL.jpg" },
  { sku: "G00-003-207", nombre: "SteelSeries Aerox 9 Wireless", precio: 85, img: "https://tse3.mm.bing.net/th/id/OIP.okKXnHm32P1ihMXMndKdIgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { sku: "G00-003-208", nombre: "Corsair Dark Core RGB Pro", precio: 183.75, img: "https://multimedia.bbycastatic.ca/multimedia/products/500x500/144/14415/14415754.jpg" },
  { sku: "G00-003-209", nombre: "Corsair 4000D Airflow", precio: 165, img: "https://tse2.mm.bing.net/th/id/OIP.ByzbxGLAFum8rmVggVktQwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { sku: "G00-003-210", nombre: "NZXT H7 Flow", precio: 463.60, img: "https://tse3.mm.bing.net/th/id/OIP.sm_bgCE0DoiuILAWVpzuHwHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { sku: "G00-003-211", nombre: "Lian Li O11 Dynamic EVO", precio: 455, img: "https://tse1.mm.bing.net/th/id/OIP.3GNWCV0X3uQH7fGnPAJfYQHaHa?w=1074&h=1074&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { sku: "G00-003-212", nombre: "Fractal Design North", precio: 823, img: "https://www.fractal-design.com/app/uploads/2022/12/North_White_TGC_1-Left-Front.jpg" },
  { sku: "G00-003-213", nombre: "HyperX Cloud III", precio: 277, img: "https://product.hstatic.net/200000722513/product/cloudiired-gearvn_b0453655c60648d3b51117240e9ccd86.jpg" },
  { sku: "G00-003-214", nombre: "SteelSeries Arctis Nova Pro", precio: 911.74, img: "https://cdn11.bigcommerce.com/s-q8jsr/images/stencil/1000x1000/products/3736/23597/SteelSeries_Arctis_Nova_Pro_Wireless-2__74953.1680490120.jpg?c=2" },
  { sku: "G00-003-215", nombre: "Logitech G Pro X Lightspeed", precio: 442.15, img: "https://www.bhphotovideo.com/images/images1500x1500/logitech_g_981_001268_pro_x_2_wireless_1763227.jpg" },
  { sku: "G00-003-216", nombre: "Razer BlackShark V2 Pro", precio: 179.99, img: "https://i5.walmartimages.com/seo/Razer-Blackshark-V2-Pro-Hyperspeed-Wireless-PC-Gaming-Headset-2-4GHz-BT-70Hr-Battery-320g-Black_2810111a-1c86-4fe4-919c-51b9fa48cd4a.425eb5fb130f8059899fab21f848df21.png" }
];

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function renderizarProductos(contPrincipal) {
  const contenedor = $(contPrincipal);

  productos.forEach(p => {
    const card = $(`
      <article class="main__article main__article--card" data-sku="${p.sku}">
        <img class="article__img" src="${p.img}" alt="${p.nombre}">
        <p class="article__paragraph--sku">${p.sku}</p>
        <span class="article__span--nombre">${p.nombre}</span><br>
        <span class="article__span--price">${p.precio}$</span><br>
        <button class="article__button">Agregar al carrito</button>
      </article>
    `);
    contenedor.append(card);
  });
}

$(document).ready(() => {
  const contenedorPadre = $(".main__container--grid");
  renderizarProductos(contenedorPadre);

  contenedorPadre.on("click", ".article__button", function (event) {
    const articulo = $(event.target).closest(".main__article--card");
    const skuProducto = articulo.data("sku");
    const productoSeleccionado = productos.find(p => p.sku === skuProducto);
    const iva = 0.16;

    const carrito = obtenerCarrito();
    const index = carrito.findIndex(p => p.sku === skuProducto);

    let cantidadActual;
    if (index !== -1) {
      carrito[index].cantidad += 1;
      carrito[index].subtotal = carrito[index].cantidad * carrito[index].precio * (1 + iva);
      cantidadActual = carrito[index].cantidad;
    } else {
      const productoCompleto = {
        sku: productoSeleccionado.sku,
        nombre: productoSeleccionado.nombre,
        precio: productoSeleccionado.precio,
        img: productoSeleccionado.img,
        cantidad: 1,
        subtotal: productoSeleccionado.precio * (1 + iva)
      };
      carrito.push(productoCompleto);
      cantidadActual = 1;
    }

    guardarCarrito(carrito);

    Swal.fire({
      icon: "success",
      title: "Producto agregado al carrito",
      text: `${productoSeleccionado.nombre} agregado al carrito con (${cantidadActual}) unidades`,
      timer: 1000,
      showConfirmButton: false
    });
  });
});