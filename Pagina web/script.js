// WhatsApp de la tienda: código de país 502 + 8 dígitos, SIN espacios ni signos
const TELEFONO_WHATSAPP = "50244619770";

// Carpeta donde van las fotos reales de cada producto (junto a tu index.html)
const CARPETA_IMG = "img/";

const productos = [
  // --- CUIDADO DE LA PIEL ---
  { id: 1, nombre: "Nivea Deo Spray Aclarado Nat Satin 150ml", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Desodorante en spray con efecto aclarado natural y acabado satinado.", imagen: "nivea-deo-spray-nat-satin-150ml.jpg" },
  { id: 2, nombre: "Nivea Deo Spray Aclarado Natural 150ml", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Desodorante antitranspirante en spray para tono uniforme.", imagen: "nivea-deo-spray-aclarado-natural-150ml.jpg" },
  { id: 3, nombre: "Nivea Deo Roll On Aclarado Natural 50ml (Rosado)", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Protección suave roll-on de 48 horas con fórmula aclarante.", imagen: "nivea-deo-roll-on-aclarado-50ml.jpg" },
  { id: 4, nombre: "Nivea Crema Cuidado Aclarado Natural 50ml", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Crema hidratante facial y corporal de rápida absorción.", imagen: "nivea-crema-aclarado-natural-50ml.jpg" },
  { id: 5, nombre: "Nivea Crema Lata 20ml", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Crema clásica hidratante multiusos en presentación portátil.", imagen: "nivea-crema-lata-20ml.jpg" },
  { id: 6, nombre: "Nivea Body Aclarado Natural Tarro 100ml", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Crema corporal nutritiva para restaurar el tono natural de la piel.", imagen: "nivea-body-aclarado-tarro-100ml.jpg" },
  { id: 7, nombre: "Jabón Dove (Paquete)", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Jabón en barra con 1/4 de crema humectante para piel suave.", imagen: "jabon-dove-paquete.jpg" },
  { id: 8, nombre: "Desodorante (Presentación Familiar)", categoria: "piel", etiqueta: "Cuidado de la Piel", descripcion: "Protección diaria de larga duración contra el sudor y mal olor.", imagen: "desodorante-familiar.jpg" },

  // --- CABELLO ---
  { id: 9, nombre: "Champú Head & Shoulders", categoria: "cabello", etiqueta: "Cabello", descripcion: "Control caspa y limpieza profunda con frescura duradera.", imagen: "champu-head-shoulders.jpg" },
  { id: 10, nombre: "Shampoo Cuidado Diario", categoria: "cabello", etiqueta: "Cabello", descripcion: "Shampoo tamaño grande para brillo y suavidad.", imagen: "shampoo-cuidado-diario.jpg" },
  { id: 11, nombre: "Shampoo Nutrición y Brillo", categoria: "cabello", etiqueta: "Cabello", descripcion: "Limpieza revitalizante para todo tipo de cabello.", imagen: "shampoo-nutricion-brillo.jpg" },

  // --- BEBÉ Y MATERNIDAD ---
  { id: 12, nombre: "Evenflo Mamón Silicón Recién Nacido (4 Unidades)", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Mamones suaves de silicón flujo lento ideales para recién nacidos.", imagen: "evenflo-mamon-recien-nacido-x4.jpg" },
  { id: 13, nombre: "Evenflo Mamón Silicón Jugo Flujo Rápido (4 Unidades)", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Mamones de silicón resistentes con abertura de flujo rápido.", imagen: "evenflo-mamon-flujo-rapido-x4.jpg" },
  { id: 14, nombre: "Evenflo Mamón Silicón Estándar con Escobillón (4 Unidades)", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Set de 4 mamones estándar e incluye cepillo limpiador.", imagen: "evenflo-mamon-estandar-escobillon-x4.jpg" },
  { id: 15, nombre: "Protectores de Lactancia Evenflo Pads Advanced x 30", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Discos absorbentes ultra delgados y respirables (caja de 30).", imagen: "evenflo-pads-lactancia-x30.jpg" },
  { id: 16, nombre: "Protectores de Lactancia Evenflo Pads Advanced x 48", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Caja económica de 48 protectores desechables con gel absorbente.", imagen: "evenflo-pads-lactancia-x48.jpg" },
  { id: 17, nombre: "Biberón Evenflo Contour 8 Onzas", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Diseño ergonómico fácil de sostener de 8 oz libre de BPA.", imagen: "evenflo-biberon-contour-8oz.jpg" },
  { id: 18, nombre: "Biberón Evenflo Contour 4 Onzas", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Biberón compacto de 4 oz con válvula anticólicos.", imagen: "evenflo-biberon-contour-4oz.jpg" },
  { id: 19, nombre: "Pacha Evenflo Advanced Flujo Medio 9 Oz", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Pacha cuello ancho Advanced de 9 oz con doble válvula.", imagen: "evenflo-pacha-advanced-9oz.jpg" },
  { id: 20, nombre: "Pacha Evenflo Advanced Flujo Medio 5 Oz", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Pacha cuello ancho Advanced de 5 oz fácil de limpiar.", imagen: "evenflo-pacha-advanced-5oz.jpg" },
  { id: 21, nombre: "Lava Pachas Evenflo Sea Friends", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Cepillo con esponja y cerdas suaves para limpiar biberones.", imagen: "evenflo-lava-pachas-sea-friends.jpg" },
  { id: 22, nombre: "Toallitas Húmedas", categoria: "bebe", etiqueta: "Bebé y Maternidad", descripcion: "Paquete de toallitas húmedas suaves sin alcohol.", imagen: "toallitas-humedas.jpg" },

  // --- HIGIENE Y HOGAR ---
  { id: 23, nombre: "Crema Dental Colgate Total", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Protección antibacterial completa para dientes y encías.", imagen: "crema-dental-colgate-total.jpg" },
  { id: 24, nombre: "Crema Dental Familiar", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Limpieza profunda y aliento fresco para toda la familia.", imagen: "crema-dental-familiar.jpg" },
  { id: 25, nombre: "Gasa Cureband 10x10 x 48 Unidades (24 Sobres)", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Gasas estériles de algodón 10x10 cm para botiquín y curaciones.", imagen: "gasa-cureband-10x10.jpg" },
  { id: 26, nombre: "Detergente Más Color", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Detergente líquido especializado en cuidar y revivir los colores.", imagen: "detergente-mas-color.jpg" },
  { id: 27, nombre: "Detergente Líquido Multiusos", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Remoción de manchas difíciles en ropa blanca y de color.", imagen: "detergente-liquido-multiusos.jpg" },
  { id: 28, nombre: "Suavitel 8 Litros", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Suavizante de telas presentación rendidora de 8L.", imagen: "suavitel-8l.jpg" },
  { id: 29, nombre: "Downy Beads Calm 34 oz", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Perlas potenciadoras de aroma relajante para el lavado.", imagen: "downy-beads-calm-34oz.jpg" },
  { id: 30, nombre: "Downy Beads Unstopables", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Perlas de frescura intensa de larga duración para prendas.", imagen: "downy-beads-unstopables.jpg" },
  { id: 31, nombre: "Downy Aromaterapia 24.5 oz", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Potenciador de aroma suave para ropa de cama y prendas.", imagen: "downy-aromaterapia-24oz.jpg" },
  { id: 32, nombre: "Alimento Húmedo Cesar", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Comida gourmet húmeda para perros.", imagen: "alimento-humedo-cesar.jpg" },
  { id: 33, nombre: "Escalera / Peldaños Multiusos", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Banco de peldaños resistente y antideslizante para el hogar.", imagen: "escalera-peldanos.jpg" },
  { id: 34, nombre: "Bolsa Reutilizable Ecológica", categoria: "higiene-hogar", etiqueta: "Higiene y Hogar", descripcion: "Bolsa reutilizable resistente ideal para compras.", imagen: "bolsa-reutilizable.jpg" }
];

// Imagen de respaldo si falta la foto de un producto
const IMAGEN_RESPALDO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="400"><rect width="100%" height="100%" fill="#f1f1f1"/><text x="50%" y="50%" fill="#999" font-family="Arial" font-size="22" text-anchor="middle">Foto próximamente</text></svg>'
  );

// Referencias al DOM
const grid = document.getElementById("catalogo-grid");
const buscador = document.getElementById("buscador");
const btnLimpiar = document.getElementById("btn-limpiar");
const selectOrdenar = document.getElementById("ordenar");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const mensajeVacio = document.getElementById("sin-resultados");

let categoriaActual = "todos";
let textoBusqueda = "";
let ordenActual = "defecto";

// Elimina tildes, diéresis y convierte a minúsculas
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function renderizarProductos() {
  grid.innerHTML = "";

  const busquedaLimpia = normalizarTexto(textoBusqueda);
  const palabrasClave = busquedaLimpia.split(/\s+/).filter(Boolean);

  // 1. Filtrar por categoría y búsqueda flexible sin tildes
  let filtrados = productos.filter((prod) => {
    const coincideCategoria =
      categoriaActual === "todos" || prod.categoria === categoriaActual;

    const textoProducto = normalizarTexto(
      `${prod.nombre} ${prod.descripcion} ${prod.etiqueta}`
    );

    const coincideTexto = palabrasClave.every((palabra) =>
      textoProducto.includes(palabra)
    );

    return coincideCategoria && coincideTexto;
  });

  // 2. Ordenar resultados
  if (ordenActual === "nombre-asc") {
    filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  } else if (ordenActual === "nombre-desc") {
    filtrados.sort((a, b) => b.nombre.localeCompare(a.nombre, "es"));
  }

  // 3. Mostrar mensaje si no hay coincidencias
  if (filtrados.length === 0) {
    mensajeVacio.classList.remove("oculto");
    return;
  }

  mensajeVacio.classList.add("oculto");

  // 4. Renderizar tarjetas
  filtrados.forEach((prod) => {
    const mensajeWhatsApp = encodeURIComponent(
      `Hola Variedades Anamel, me interesa este producto: ${prod.nombre}`
    );
    const enlaceWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${mensajeWhatsApp}`;

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card");
    tarjeta.innerHTML = `
      <img src="${CARPETA_IMG}${prod.imagen}" alt="${prod.nombre}" loading="lazy"
           onerror="this.onerror=null;this.src='${IMAGEN_RESPALDO}'">
      <div class="card-body">
        <span class="badge">${prod.etiqueta}</span>
        <h3>${prod.nombre}</h3>
        <p>${prod.descripcion}</p>
        <div class="card-footer">
          <a href="${enlaceWhatsApp}" target="_blank" rel="noopener" class="btn-whatsapp">Pedir</a>
        </div>
      </div>
    `;
    grid.appendChild(tarjeta);
  });
}

// Eventos de filtros por categoría
botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    categoriaActual = boton.dataset.categoria;
    renderizarProductos();
  });
});

// Evento de búsqueda y visibilidad del botón limpiar
buscador.addEventListener("input", (e) => {
  textoBusqueda = e.target.value;
  if (textoBusqueda.trim().length > 0) {
    btnLimpiar.classList.remove("oculto");
  } else {
    btnLimpiar.classList.add("oculto");
  }
  renderizarProductos();
});

// Evento botón limpiar búsqueda
btnLimpiar.addEventListener("click", () => {
  buscador.value = "";
  textoBusqueda = "";
  btnLimpiar.classList.add("oculto");
  buscador.focus();
  renderizarProductos();
});

// Evento selector de ordenamiento
selectOrdenar.addEventListener("change", (e) => {
  ordenActual = e.target.value;
  renderizarProductos();
});

// Cargar catálogo inicial
renderizarProductos();