// =========================================
// 1. BASE DE DATOS DE JOYAS (25 PIEZAS)
// =========================================
const FOTO_RESPALDO =
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80";

const CLAVE_JOYAS = "tt_joyas_v7";
const CLAVE_BOLSA = "tt_bolsa_v7";

const joyasIniciales = [
  // --- MUJER (8: 3 con descuento, 5 sin descuento) ---
  {
    id: 1,
    nombre: "Anillo Solitario Aurora",
    categoria: "Mujer",
    descripcion: "Anillo clásico con engaste elevado para compromiso o ocasiones especiales.",
    contiene: "Oro 18k sólido (3.4 g), piedra corte brillante y estuche de terciopelo.",
    precioOriginal: 560,
    stock: 4,
    imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    resenas: [{ autor: "Valeria M.", estrellas: 5, comentario: "Brilla increíble en persona." }]
  },
  {
    id: 2,
    nombre: "Set Collar y Aretes Gota Estelar",
    categoria: "Mujer",
    descripcion: "Juego coordinado de collar y aretes en forma de gota luminosa.",
    contiene: "Collar de 45 cm, par de aretes a juego en plata 925 baño oro 18k y caja.",
    precioOriginal: 230,
    descuento: 15,
    stock: 7,
    imagen: "./img/2.jpg",
    resenas: []
  },
  {
    id: 3,
    nombre: "Reloj Dama Esfera Dorada",
    categoria: "Mujer",
    descripcion: "Reloj de vestir ultra delgado con bisel fino y correa metálica.",
    contiene: "Caja de 32 mm, movimiento de cuarzo, malla ajustable y garantía.",
    precioOriginal: 310,
    descuento: 20,
    stock: 5,
    imagen: "./img/3.jpg",
    resenas: []
  },
  {
    id: 4,
    nombre: "Anillo Halo Zafiro Noche",
    categoria: "Mujer",
    descripcion: "Anillo de inspiración editorial con piedra central azul profundo.",
    contiene: "Plata 925 rodiada, halo de circonias y certificado de autenticidad.",
    precioOriginal: 275,
    stock: 6,
    imagen: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    resenas: []
  },
  {
    id: 5,
    nombre: "Juego Collar y Aretes Perla Real",
    categoria: "Mujer",
    descripcion: "Conjunto nupcial y de gala con perlas cultivadas de brillo suave.",
    contiene: "Gargantilla de 44 cm, aretes de perla y paño de limpieza.",
    precioOriginal: 215,
    descuento: 12,
    stock: 8,
    imagen: "./img/5.jpg",
    resenas: []
  },
  {
    id: 6,
    nombre: "Pulsera Rígida Brillo Cuarzo",
    categoria: "Mujer",
    descripcion: "Brazalete abierto de líneas puras con terminales facetados.",
    contiene: "Acero 316L enchapado en oro 18k y bolsa antipolvo.",
    precioOriginal: 160,
    stock: 9,
    imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    resenas: []
  },
  {
    id: 7,
    nombre: "Anillo Cinta Entrelazada",
    categoria: "Mujer",
    descripcion: "Doble banda entrelazada que simboliza unión y continuidad.",
    contiene: "Oro laminado 18k, acabado espejo y estuche rígido.",
    precioOriginal: 145,
    stock: 11,
    imagen: "./img/7.jpg",
    resenas: []
  },
  {
    id: 8,
    nombre: "Reloj Dama Correa Cuero Marfil",
    categoria: "Mujer",
    descripcion: "Estilo vintage-chic con esfera limpia y correa suave.",
    contiene: "Reloj 30 mm, correa intercambiable y estuche de viaje.",
    precioOriginal: 240,
    stock: 4,
    imagen: "./img/8.jpg",
    resenas: []
  },

  // --- HOMBRE (7: 2 con descuento, 5 sin descuento) ---
  {
    id: 9,
    nombre: "Reloj Cronógrafo Obsidian",
    categoria: "Hombre",
    descripcion: "Reloj de presencia ejecutiva con subesferas y bisel oscuro.",
    contiene: "Caja de 42 mm, acero pavonado, resistencia al agua básica y estuche.",
    precioOriginal: 390,
    descuento: 20,
    stock: 5,
    imagen: "./img/9.jpg",
    resenas: []
  },
  {
    id: 10,
    nombre: "Anillo Sello Soberano",
    categoria: "Hombre",
    descripcion: "Sello masculino de perfil limpio con piedra negra pulida.",
    contiene: "Plata 925 maciza con detalle de ónix y bolsa de gamuza.",
    precioOriginal: 210,
    stock: 6,
    imagen: "./img/10.jpg",
    resenas: []
  },
  {
    id: 11,
    nombre: "Pulsera Eslabón Imperial",
    categoria: "Hombre",
    descripcion: "Eslabones sólidos de alto brillo para usar sola o con reloj.",
    contiene: "Oro laminado 18k (18.5 cm) y broche de seguridad.",
    precioOriginal: 280,
    descuento: 20,
    stock: 4,
    imagen: "./img/11.jpg",
    resenas: []
  },
  {
    id: 12,
    nombre: "Reloj Caballero Acero Clásico",
    categoria: "Hombre",
    descripcion: "Diseño atemporal con marcadores plateados y fechador.",
    contiene: "Caja de 40 mm, brazalete articulado y certificado.",
    precioOriginal: 340,
    stock: 7,
    imagen: "./img/12.jpg",
    resenas: []
  },
  {
    id: 13,
    nombre: "Cadena Cubana Titan",
    categoria: "Hombre",
    descripcion: "Cadena de eslabones planos de excelente caída.",
    contiene: "Acero 316L de 55 cm y cierre de caja reforzado.",
    precioOriginal: 175,
    stock: 9,
    imagen: "./img/13.jpg",
    resenas: []
  },
  {
    id: 14,
    nombre: "Anillo Facetado Grafito",
    categoria: "Hombre",
    descripcion: "Aro moderno con cortes angulares que captan la luz.",
    contiene: "Titanio cepillado con borde dorado y estuche.",
    precioOriginal: 145,
    stock: 8,
    imagen: "./img/14.jpg",
    resenas: []
  },
  {
    id: 15,
    nombre: "Set Collar y Dije Brújula",
    categoria: "Hombre",
    descripcion: "Dije simbólico de brújula en cadena resistente.",
    contiene: "Medallón en acero dorado, cadena de 55 cm y tarjeta de regalo.",
    precioOriginal: 165,
    stock: 6,
    imagen: "./img/15.jpg",
    resenas: []
  },

  // --- NIÑOS (6: 3 con descuento, 3 sin descuento) ---
  {
    id: 16,
    nombre: "Juego Collar y Aretes Mariposa",
    categoria: "Niños",
    descripcion: "Set infantil encantador con esmalte suave y bordes redondeados.",
    contiene: "Collar de 38 cm, aretes de rosca a juego y cajita de regalo.",
    precioOriginal: 135,
    descuento: 15,
    stock: 8,
    imagen: "./img/16.jpg",
    resenas: []
  },
  {
    id: 17,
    nombre: "Juego Collar y Aretes Corazón Rosa",
    categoria: "Niños",
    descripcion: "Conjunto delicado para niñas con toque rosado hipoalergénico.",
    contiene: "Cadena ajustable, par de broqueles de seguridad y estuche.",
    precioOriginal: 125,
    stock: 9,
    imagen: "./img/17.jpg",
    resenas: []
  },
  {
    id: 18,
    nombre: "Juego Collar y Aretes Estrellita",
    categoria: "Niños",
    descripcion: "Set luminoso ideal para cumpleaños o primeras celebraciones.",
    contiene: "Plata 925 libre de níquel, collar y aretes de estrella.",
    precioOriginal: 140,
    descuento: 15,
    stock: 7,
    imagen: "./img/18.jpg",
    resenas: []
  },
  {
    id: 19,
    nombre: "Anillo Ajustable Flor Dulce",
    categoria: "Niños",
    descripcion: "Anillo abierto adaptable para acompañar el crecimiento.",
    contiene: "Oro 14k laminado con centro nacarado y cajita.",
    precioOriginal: 75,
    stock: 12,
    imagen: "./img/19.jpg",
    resenas: []
  },
  {
    id: 20,
    nombre: "Reloj Infantil Correa Suave",
    categoria: "Niños",
    descripcion: "Reloj ligero con números legibles y correa cómoda.",
    contiene: "Caja de 28 mm, correa flexible y estuche.",
    precioOriginal: 95,
    descuento: 15,
    stock: 10,
    imagen: "./img/20.jpg",
    resenas: []
  },
  {
    id: 21,
    nombre: "Medalla Ángel Guardián",
    categoria: "Niños",
    descripcion: "Clásico de bautizo con acabado satinado y cadena suave.",
    contiene: "Oro 14k hipoalergénico, cadena de 38 cm y estuche.",
    precioOriginal: 150,
    stock: 6,
    imagen: "./img/21.jpg",
    resenas: []
  },

  // --- UNISEX (4: 1 con descuento, 3 sin descuento) ---
  {
    id: 22,
    nombre: "Reloj Minimalista Negro Mate",
    categoria: "Unisex",
    descripcion: "Esfera limpia sin excesos que combina con cualquier outfit.",
    contiene: "Caja de 38 mm, correa ajustable y garantía.",
    precioOriginal: 220,
    stock: 8,
    imagen: "./img/22.jpg",
    resenas: []
  },
  {
    id: 23,
    nombre: "Anillo Banda Clásica Oro",
    categoria: "Unisex",
    descripcion: "Aro versátil de perfil suave para uso diario o pareja.",
    contiene: "Acero 316L baño oro 18k y estuche.",
    precioOriginal: 98,
    stock: 14,
    imagen: "./img/23.jpg",
    resenas: []
  },
  {
    id: 24,
    nombre: "Juego Collar y Aretes Aro Fino",
    categoria: "Unisex",
    descripcion: "Dúo minimalista con cadena serpiente y argollas ligeras.",
    contiene: "Collar de 50 cm, par de argollas de 14 mm y bolsa.",
    precioOriginal: 155,
    descuento: 10,
    stock: 9,
    imagen: "./img/24.jpg",
    resenas: []
  },
  {
    id: 25,
    nombre: "Pulsera Cordón y Broche Dorado",
    categoria: "Unisex",
    descripcion: "Diseño urbano con cierre metálico de alta precisión.",
    contiene: "Cordón trenzado resistente al agua y broche dorado.",
    precioOriginal: 79,
    stock: 13,
    imagen: "./img/25.jpg",
    resenas: []
  }
];

const pedidosIniciales = [
  {
    codigo: "TT-2026-1048",
    fecha: "2026-11-28",
    cliente: "Camila Rojas",
    total: 560.0,
    items: "1x Anillo Solitario Aurora",
    estadoPaso: 3,
    ubicacionActual: "Centro de distribución Lima Sur"
  },
  {
    codigo: "TT-2026-0982",
    fecha: "2026-10-14",
    cliente: "Camila Rojas",
    total: 195.5,
    items: "1x Set Collar y Aretes Gota Estelar",
    estadoPaso: 4,
    ubicacionActual: "Entregado al titular"
  }
];

// =========================================
// 2. HELPERS SEGUROS Y ESTADO
// =========================================
function leerJSON(clave, fallback) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function obtenerDescuento(joya) {
  const desc = Number(joya && joya.descuento);
  return Number.isFinite(desc) && desc > 0 ? desc : 0;
}

function calcularPrecioFinal(joya) {
  const precio = Number(joya && joya.precioOriginal) || 0;
  const desc = obtenerDescuento(joya);
  return Number((precio * (1 - desc / 100)).toFixed(2));
}

function sanearBolsa(lista) {
  if (!Array.isArray(lista)) return [];
  return lista
    .map((item) => {
      const joya = joyasIniciales.find((j) => j.id === Number(item.id));
      const precioBase = joya ? calcularPrecioFinal(joya) : Number(item.precioUnitario);
      const cantidad = Math.max(1, Number(item.cantidad) || 1);
      if (!Number.isFinite(precioBase) || precioBase <= 0) return null;
      return {
        id: Number(item.id),
        nombre: joya ? joya.nombre : String(item.nombre || "Joya"),
        precioUnitario: precioBase,
        cantidad
      };
    })
    .filter(Boolean);
}

let joyas = leerJSON(CLAVE_JOYAS, joyasIniciales);
let favoritos = leerJSON("tt_favoritos_v7", []);
let bolsa = sanearBolsa(leerJSON(CLAVE_BOLSA, []));
let pedidos = leerJSON("tt_pedidos_v7", pedidosIniciales);
let perfil = leerJSON("tt_perfil_v7", {
  nombre: "",
  correo: "",
  telefono: "",
  documento: "",
  direccion: ""
});

let categoriaActual = "Todas";
let cuponAplicado = false;

function guardarEstado() {
  localStorage.setItem(CLAVE_JOYAS, JSON.stringify(joyas));
  localStorage.setItem("tt_favoritos_v7", JSON.stringify(favoritos));
  localStorage.setItem(CLAVE_BOLSA, JSON.stringify(bolsa));
  localStorage.setItem("tt_pedidos_v7", JSON.stringify(pedidos));
  localStorage.setItem("tt_perfil_v7", JSON.stringify(perfil));
}

function setTexto(id, texto) {
  const el = document.getElementById(id);
  if (el) el.textContent = texto;
}

// =========================================
// 3. NAVEGACIÓN POR VISTAS
// =========================================
const vistas = document.querySelectorAll(".vista");

function cambiarVista(nombreVista) {
  vistas.forEach((v) => v.classList.remove("activa"));
  const destino = document.getElementById(`vista-${nombreVista}`);
  if (destino) destino.classList.add("activa");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.vista === nombreVista);
  });

  if (nombreVista === "favoritos") renderizarFavoritos();
  if (nombreVista === "pedidos") renderizarPedidos();
  if (nombreVista === "cuenta") cargarPerfilEnFormulario();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-vista]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    cambiarVista(btn.dataset.vista);
  });
});

// =========================================
// 4. CATÁLOGO Y FAVORITOS
// =========================================
const gridCatalogo = document.getElementById("grid-catalogo");
const gridFavoritos = document.getElementById("grid-favoritos");

function crearTarjetaHTML(joya) {
  const precioOriginal = Number(joya.precioOriginal) || 0;
  const desc = obtenerDescuento(joya);
  const precioFinal = calcularPrecioFinal(joya);
  const esFav = favoritos.includes(joya.id);

  return `
    <article class="card">
      <div class="img-wrapper" data-ver="${joya.id}" title="Ver detalles">
        <img src="${joya.imagen}" alt="${joya.nombre}" loading="lazy" onerror="this.onerror=null;this.src='${FOTO_RESPALDO}';" />
        ${desc > 0 ? `<span class="badge-descuento">-${desc}%</span>` : ""}
        <button type="button" class="btn-fav ${esFav ? "activo" : ""}" data-fav="${joya.id}" aria-label="Guardar en favoritos">
          ${esFav ? "♥" : "♡"}
        </button>
      </div>

      <span class="categoria-pill">${joya.categoria}</span>
      <h3>${joya.nombre}</h3>
      <p class="descripcion-corta">${joya.descripcion}</p>
      <div class="contiene-box"><strong>Contiene:</strong> ${joya.contiene}</div>

      <div class="precios-fila">
        <span class="precio-actual">$${precioFinal.toFixed(2)}</span>
        ${desc > 0 ? `<span class="precio-antes">$${precioOriginal.toFixed(2)}</span>` : ""}
      </div>
      <span class="stock-info ${joya.stock === 0 ? "stock-agotado" : ""}">
        ${joya.stock > 0 ? `Stock disponible: ${joya.stock}` : "Agotado temporalmente"}
      </span>

      <div class="card-acciones">
        <button type="button" class="btn-oro" data-agregar="${joya.id}" ${joya.stock === 0 ? "disabled" : ""}>
          ${joya.stock === 0 ? "Agotado" : "Agregar a bolsa"}
        </button>
        <button type="button" class="btn-secundario" data-ver="${joya.id}">Detalles</button>
      </div>
    </article>
  `;
}

function renderizarCatalogo() {
  if (!gridCatalogo) return;
  const filtradas =
    categoriaActual === "Todas"
      ? joyas
      : joyas.filter((j) => j.categoria === categoriaActual);

  gridCatalogo.innerHTML = filtradas.map(crearTarjetaHTML).join("");
  setTexto("contador-favoritos", String(favoritos.length));
  actualizarContadorBolsa();
}

function renderizarFavoritos() {
  if (!gridFavoritos) return;
  const listaFav = joyas.filter((j) => favoritos.includes(j.id));
  if (listaFav.length === 0) {
    gridFavoritos.innerHTML = `<div class="panel">Aún no tienes piezas guardadas en favoritos.</div>`;
    return;
  }
  gridFavoritos.innerHTML = listaFav.map(crearTarjetaHTML).join("");
}

document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filtro-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    categoriaActual = btn.dataset.categoria;
    renderizarCatalogo();
  });
});

document.body.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    e.stopPropagation();
    const id = Number(favBtn.dataset.fav);
    favoritos = favoritos.includes(id)
      ? favoritos.filter((f) => f !== id)
      : [...favoritos, id];
    guardarEstado();
    renderizarCatalogo();
    if (document.getElementById("vista-favoritos")?.classList.contains("activa")) {
      renderizarFavoritos();
    }
    return;
  }

  const addBtn = e.target.closest("[data-agregar]");
  if (addBtn) {
    agregarABolsa(Number(addBtn.dataset.agregar));
    return;
  }

  const verBtn = e.target.closest("[data-ver]");
  if (verBtn) {
    abrirModalProducto(Number(verBtn.dataset.ver));
  }
});

// =========================================
// 5. MODAL DE PRODUCTO Y RESEÑAS
// =========================================
const modalProducto = document.getElementById("modal-producto");
const contenidoModal = document.getElementById("contenido-modal");

function abrirModalProducto(id) {
  const joya = joyas.find((j) => j.id === id);
  if (!joya || !modalProducto || !contenidoModal) return;

  const precioOriginal = Number(joya.precioOriginal) || 0;
  const desc = obtenerDescuento(joya);
  const precioFinal = calcularPrecioFinal(joya);
  const resenasHTML =
    joya.resenas.length > 0
      ? joya.resenas
          .map(
            (r) => `
          <div class="resena-item">
            <strong>${r.autor}</strong> · ${"★".repeat(r.estrellas)}${"☆".repeat(5 - r.estrellas)}
            <p>${r.comentario}</p>
          </div>
        `
          )
          .join("")
      : `<p class="descripcion-corta mt-sm">Sé la primera persona en dejar una reseña.</p>`;

  contenidoModal.innerHTML = `
    <img src="${joya.imagen}" alt="${joya.nombre}" onerror="this.onerror=null;this.src='${FOTO_RESPALDO}';" style="width:100%; max-height:380px; object-fit:contain; background:#0c0c0f; padding:10px; border-radius:12px; margin-bottom:1rem;" />
    <span class="categoria-pill">${joya.categoria}</span>
    <h2 style="color:#f9e7a6; margin:0.25rem 0;">${joya.nombre}</h2>
    <p class="descripcion-corta">${joya.descripcion}</p>
    <div class="contiene-box mt-sm"><strong>Contiene:</strong> ${joya.contiene}</div>
    <div class="precios-fila mt-sm">
      <span class="precio-actual">$${precioFinal.toFixed(2)}</span>
      ${desc > 0 ? `<span class="precio-antes">$${precioOriginal.toFixed(2)}</span>` : ""}
      <span class="stock-info">Stock: ${joya.stock}</span>
    </div>
    <hr style="border:none; border-top:1px solid rgba(255,255,255,0.1); margin:1.1rem 0;" />
    <h3>Reseñas (${joya.resenas.length})</h3>
    <div>${resenasHTML}</div>
    <form id="form-resena" class="mt-sm" style="display:grid; gap:0.55rem;">
      <input type="text" id="resena-autor" placeholder="Tu nombre" value="${perfil.nombre || ""}" required />
      <select id="resena-estrellas">
        <option value="5">5 estrellas - Excelente</option>
        <option value="4">4 estrellas - Muy bueno</option>
        <option value="3">3 estrellas - Bueno</option>
        <option value="2">2 estrellas - Regular</option>
        <option value="1">1 estrella - Mejorable</option>
      </select>
      <textarea id="resena-texto" rows="2" placeholder="Escribe tu experiencia..." required></textarea>
      <button type="submit" class="btn-oro">Publicar Reseña</button>
    </form>
  `;

  modalProducto.classList.add("abierto");

  const formResena = document.getElementById("form-resena");
  if (formResena) {
    formResena.addEventListener("submit", (e) => {
      e.preventDefault();
      const autor = document.getElementById("resena-autor").value.trim();
      const estrellas = Number(document.getElementById("resena-estrellas").value);
      const comentario = document.getElementById("resena-texto").value.trim();
      if (!autor || !comentario) return;
      joya.resenas.unshift({ autor, estrellas, comentario });
      guardarEstado();
      abrirModalProducto(id);
    });
  }
}

document.getElementById("btn-cerrar-modal")?.addEventListener("click", () => {
  modalProducto?.classList.remove("abierto");
});

modalProducto?.addEventListener("click", (e) => {
  if (e.target === modalProducto) modalProducto.classList.remove("abierto");
});

// =========================================
// 6. BOLSA Y CHECKOUT A PRUEBA DE FALLOS
// =========================================
const drawerBolsa = document.getElementById("drawer-bolsa");
const itemsBolsaEl = document.getElementById("items-bolsa");

document.getElementById("btn-abrir-bolsa")?.addEventListener("click", () => {
  autocompletarCheckout();
  renderizarBolsa();
  drawerBolsa?.classList.add("abierto");
});

document.getElementById("btn-cerrar-bolsa")?.addEventListener("click", () => {
  drawerBolsa?.classList.remove("abierto");
});

function actualizarContadorBolsa() {
  const totalUnidades = bolsa.reduce((acc, item) => acc + (Number(item.cantidad) || 0), 0);
  setTexto("contador-bolsa", String(totalUnidades));
}

function agregarABolsa(id) {
  const joya = joyas.find((j) => j.id === id);
  if (!joya || joya.stock <= 0) return;

  joya.stock -= 1;
  const precioUnitario = calcularPrecioFinal(joya);
  const existente = bolsa.find((item) => item.id === id);

  if (existente) {
    existente.cantidad += 1;
    existente.precioUnitario = precioUnitario;
  } else {
    bolsa.push({
      id: joya.id,
      nombre: joya.nombre,
      precioUnitario,
      cantidad: 1
    });
  }

  guardarEstado();
  renderizarCatalogo();
  renderizarBolsa();
  autocompletarCheckout();
  drawerBolsa?.classList.add("abierto");
}

function quitarDeBolsa(id) {
  const idx = bolsa.findIndex((i) => i.id === id);
  if (idx === -1) return;

  const joya = joyas.find((j) => j.id === id);
  if (joya) joya.stock += bolsa[idx].cantidad;

  bolsa.splice(idx, 1);
  guardarEstado();
  renderizarCatalogo();
  renderizarBolsa();
}

function calcularTotalesBolsa() {
  const subtotal = bolsa.reduce(
    (acc, i) => acc + (Number(i.precioUnitario) || 0) * (Number(i.cantidad) || 0),
    0
  );
  const descuento = cuponAplicado ? subtotal * 0.15 : 0;
  const total = Math.max(0, subtotal - descuento);
  return { subtotal, descuento, total };
}

function renderizarBolsa() {
  if (itemsBolsaEl) {
    if (bolsa.length === 0) {
      itemsBolsaEl.innerHTML = `<p class="descripcion-corta">Tu bolsa está vacía. Agrega joyas desde el catálogo.</p>`;
    } else {
      itemsBolsaEl.innerHTML = bolsa
        .map(
          (item) => `
          <div class="item-bolsa">
            <div>
              <strong>${item.nombre}</strong>
              <div class="descripcion-corta">${item.cantidad} x $${Number(item.precioUnitario).toFixed(2)}</div>
            </div>
            <button type="button" class="btn-icono" data-quitar="${item.id}" title="Quitar">✕</button>
          </div>
        `
        )
        .join("");
    }
  }

  const { subtotal, descuento, total } = calcularTotalesBolsa();
  setTexto("bolsa-subtotal", `$${subtotal.toFixed(2)}`);
  setTexto("bolsa-descuento", `-$${descuento.toFixed(2)}`);
  setTexto("bolsa-total", `$${total.toFixed(2)}`);
  actualizarContadorBolsa();
}

itemsBolsaEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-quitar]");
  if (btn) quitarDeBolsa(Number(btn.dataset.quitar));
});

document.getElementById("btn-aplicar-cupon")?.addEventListener("click", () => {
  const input = document.getElementById("input-cupon");
  const code = (input?.value || "").trim().toUpperCase();
  if (code === "TESORO15") {
    cuponAplicado = true;
    setTexto("mensaje-cupon", "Cupón TESORO15 aplicado: 15% de descuento extra.");
  } else {
    cuponAplicado = false;
    setTexto("mensaje-cupon", "Cupón inválido. Prueba con TESORO15.");
  }
  renderizarBolsa();
});

function autocompletarCheckout() {
  const map = {
    "checkout-nombre": perfil.nombre,
    "checkout-correo": perfil.correo,
    "checkout-telefono": perfil.telefono,
    "checkout-direccion": perfil.direccion
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && !el.value) el.value = val || "";
  });
}

const formCheckout = document.getElementById("form-checkout");
formCheckout?.addEventListener("submit", (e) => {
  e.preventDefault();

  if (bolsa.length === 0) {
    setTexto("mensaje-checkout", "Agrega al menos una joya antes de confirmar.");
    return;
  }

  const nombre = (document.getElementById("checkout-nombre")?.value || perfil.nombre || "Cliente").trim();
  const correo = (document.getElementById("checkout-correo")?.value || perfil.correo || "").trim();
  const telefono = (document.getElementById("checkout-telefono")?.value || perfil.telefono || "").trim();
  const direccion = (document.getElementById("checkout-direccion")?.value || perfil.direccion || "Retiro en tienda").trim();

  const { total } = calcularTotalesBolsa();
  const codigo = `TT-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  pedidos.unshift({
    codigo,
    fecha: new Date().toISOString().split("T")[0],
    cliente: nombre,
    total: Number(total.toFixed(2)),
    items: bolsa.map((i) => `${i.cantidad}x ${i.nombre}`).join(", "),
    estadoPaso: 1,
    ubicacionActual: `Pedido registrado para envío a ${direccion}`
  });

  perfil = { ...perfil, nombre, correo, telefono, direccion };
  bolsa = [];
  cuponAplicado = false;
  guardarEstado();
  renderizarCatalogo();
  renderizarBolsa();
  setTexto("mensaje-checkout", `¡Pedido confirmado! Código de rastreo: ${codigo}`);
});

// =========================================
// 7. PEDIDOS Y RASTREO
// =========================================
const listaPedidosEl = document.getElementById("lista-pedidos");
const resultadoRastreoEl = document.getElementById("resultado-rastreo");

function renderizarPedidos() {
  if (!listaPedidosEl) return;
  if (pedidos.length === 0) {
    listaPedidosEl.innerHTML = `<div class="panel">Aún no tienes pedidos registrados.</div>`;
    return;
  }

  listaPedidosEl.innerHTML = pedidos
    .map(
      (p) => `
      <article class="pedido-card">
        <div>
          <span class="categoria-pill">${p.codigo}</span>
          <h3>${p.items}</h3>
          <p class="descripcion-corta">Fecha: ${p.fecha} · Cliente: ${p.cliente} · Total: <strong>$${Number(p.total || 0).toFixed(2)}</strong></p>
        </div>
        <button type="button" class="btn-secundario" data-rastrear="${p.codigo}">Ver Seguimiento</button>
      </article>
    `
    )
    .join("");
}

listaPedidosEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rastrear]");
  if (!btn) return;
  const codigo = btn.dataset.rastrear;
  cambiarVista("rastreo");
  const input = document.getElementById("codigo-rastreo-input");
  if (input) input.value = codigo;
  mostrarRastreo(codigo);
});

function mostrarRastreo(codigo) {
  if (!resultadoRastreoEl) return;
  const pedido = pedidos.find((p) => p.codigo.toUpperCase() === codigo.trim().toUpperCase());
  if (!pedido) {
    resultadoRastreoEl.innerHTML = `<p>No se encontró un pedido con el código <strong>${codigo}</strong>. Prueba con <strong>TT-2026-1048</strong>.</p>`;
    return;
  }

  const pasos = ["Confirmado", "En taller / empaque", "En camino", "Entregado"];
  resultadoRastreoEl.innerHTML = `
    <span class="categoria-pill">Código: ${pedido.codigo}</span>
    <h3>${pedido.items}</h3>
    <p class="descripcion-corta">Ubicación actual: <strong>${pedido.ubicacionActual}</strong></p>
    <div class="pasos-envio">
      ${pasos
        .map(
          (titulo, idx) => `
          <div class="paso ${idx + 1 <= pedido.estadoPaso ? "completado" : ""}">
            <strong>${idx + 1}. ${titulo}</strong>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

document.getElementById("form-rastreo")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const codigo = document.getElementById("codigo-rastreo-input")?.value || "";
  mostrarRastreo(codigo);
});

// =========================================
// 8. MI CUENTA
// =========================================
function cargarPerfilEnFormulario() {
  const campos = ["nombre", "correo", "telefono", "documento", "direccion"];
  campos.forEach((campo) => {
    const el = document.getElementById(`cuenta-${campo}`);
    if (el) el.value = perfil[campo] || "";
  });
}

document.getElementById("form-cuenta")?.addEventListener("submit", (e) => {
  e.preventDefault();
  perfil = {
    nombre: (document.getElementById("cuenta-nombre")?.value || "").trim(),
    correo: (document.getElementById("cuenta-correo")?.value || "").trim(),
    telefono: (document.getElementById("cuenta-telefono")?.value || "").trim(),
    documento: (document.getElementById("cuenta-documento")?.value || "").trim(),
    direccion: (document.getElementById("cuenta-direccion")?.value || "").trim()
  };
  guardarEstado();
  setTexto("estado-cuenta", "Datos personales guardados correctamente.");
});

// =========================================
// INICIALIZACIÓN
// =========================================
renderizarCatalogo();
renderizarBolsa();
mostrarRastreo("TT-2026-1048");