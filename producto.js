// Página de detalle: producto.html?id=NUMERO
(function () {
  const contenedor = document.getElementById("detalle");
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const prod = productos.find((p) => p.id === id);

  if (!prod) {
    contenedor.innerHTML = `
      <div class="mensaje-vacio">
        <p>No encontramos este producto.</p>
        <a class="btn-detalle btn-volver-grande" href="index.html">Volver al catálogo</a>
      </div>`;
    return;
  }

  document.title = `${prod.nombre} | Variedades Anamel`;

  const filas = obtenerEspecificaciones(prod)
    .map(([clave, valor]) => `<tr><th>${clave}</th><td>${valor}</td></tr>`)
    .join("");

  // Galería: la foto de portada + las fotos extra del campo "imagenes" (si existen)
  const fotos = [prod.imagen, ...(Array.isArray(prod.imagenes) ? prod.imagenes : [])];

  const miniaturas =
    fotos.length > 1
      ? `<div class="miniaturas">` +
        fotos
          .map(
            (foto, i) => `
          <button type="button" class="miniatura${i === 0 ? " activa" : ""}" data-foto="${foto}"
                  aria-label="Ver foto ${i + 1} de ${fotos.length}">
            <img src="${CARPETA_IMG}${foto}" alt="${prod.nombre} - foto ${i + 1}"
                 onerror="this.onerror=null;this.src='${IMAGEN_RESPALDO}'">
          </button>`
          )
          .join("") +
        `</div>`
      : "";

  contenedor.innerHTML = `
    <article class="detalle">
      <div class="galeria">
        <div class="detalle-imagen">
          <span class="badge">${prod.etiqueta}</span>
          <img id="foto-principal" src="${CARPETA_IMG}${fotos[0]}" alt="${prod.nombre}"
               onerror="this.onerror=null;this.src='${IMAGEN_RESPALDO}'">
        </div>
        ${miniaturas}
      </div>

      <div class="detalle-info">
        <h1>${prod.nombre}</h1>
        <p class="detalle-descripcion">${prod.descripcion}</p>

        <h2>Especificaciones</h2>
        <table class="tabla-specs"><tbody>${filas}</tbody></table>

        <div class="detalle-acciones">
          <a class="btn-whatsapp btn-grande" href="${enlaceWhatsApp(prod)}" target="_blank" rel="noopener">Pedir por WhatsApp</a>
          <a class="btn-detalle btn-grande" href="index.html">Volver al catálogo</a>
        </div>
      </div>
    </article>
  `;

  // Cambiar la foto principal al tocar una miniatura
  const fotoPrincipal = document.getElementById("foto-principal");
  const botones = contenedor.querySelectorAll(".miniatura");
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      fotoPrincipal.src = CARPETA_IMG + boton.dataset.foto;
      botones.forEach((b) => b.classList.remove("activa"));
      boton.classList.add("activa");
    });
  });

  // Productos relacionados de la misma categoría (carrusel con flechas)
  // Se ordenan en círculo a partir del producto actual, así cada producto
  // muestra primero los que le siguen y la lista cambia de un producto a otro.
  const mismaCategoria = productos.filter((p) => p.categoria === prod.categoria);
  const posicion = mismaCategoria.findIndex((p) => p.id === prod.id);
  const relacionados = [
    ...mismaCategoria.slice(posicion + 1),
    ...mismaCategoria.slice(0, posicion)
  ].slice(0, 12);

  const seccion = document.getElementById("relacionados");
  const pista = document.getElementById("relacionados-grid");
  const flechas = document.getElementById("carrusel-flechas");
  const btnPrev = document.getElementById("flecha-prev");
  const btnNext = document.getElementById("flecha-next");

  if (relacionados.length > 0) {
    relacionados.forEach((p) => pista.appendChild(crearTarjeta(p)));
    seccion.classList.remove("oculto");

    // Cuánto se mueve el carrusel con cada clic: una tarjeta y su espacio
    function pasoCarrusel() {
      const tarjeta = pista.querySelector(".card");
      const espacio = parseFloat(getComputedStyle(pista).columnGap) || 0;
      return tarjeta ? tarjeta.offsetWidth + espacio : pista.clientWidth * 0.8;
    }

    // Activa o desactiva las flechas según la posición, y las oculta si todo cabe
    function actualizarFlechas() {
      const cabeTodo = pista.scrollWidth <= pista.clientWidth + 2;
      flechas.classList.toggle("oculto", cabeTodo);
      btnPrev.disabled = pista.scrollLeft <= 2;
      btnNext.disabled = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 2;
    }

    btnPrev.addEventListener("click", () => {
      pista.scrollBy({ left: -pasoCarrusel(), behavior: "smooth" });
    });
    btnNext.addEventListener("click", () => {
      pista.scrollBy({ left: pasoCarrusel(), behavior: "smooth" });
    });

    pista.addEventListener("scroll", actualizarFlechas, { passive: true });
    window.addEventListener("resize", actualizarFlechas);
    window.addEventListener("load", actualizarFlechas);
    actualizarFlechas();
  }
})();
