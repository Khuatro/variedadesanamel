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

  // Productos relacionados de la misma categoría
  const relacionados = productos
    .filter((p) => p.categoria === prod.categoria && p.id !== prod.id)
    .slice(0, 4);

  const seccion = document.getElementById("relacionados");
  const gridRel = document.getElementById("relacionados-grid");
  if (relacionados.length > 0) {
    relacionados.forEach((p) => gridRel.appendChild(crearTarjeta(p)));
    seccion.classList.remove("oculto");
  }
})();