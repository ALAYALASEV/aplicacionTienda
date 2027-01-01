// ===== MENÚ EN MÓVIL Y TABLET =====
const menu = document.getElementById("menu");
const menuBoton = document.getElementById("menu-boton");
//Primer elemento del toggle como se llama la etiqueta de css y el segundo el valor que le llega a la función
function cambiarMenu(abierto) {
  menu.classList.toggle("abierto", abierto); // funciona como un interrupto pone o quita una clase CSS en un elemento HTML
  menuBoton.setAttribute("aria-expanded", String(abierto));// setAttribute sirve para cambiar el atributo de un elemento HTML
  menuBoton.textContent = abierto ? "Cerrar" : "Menú";// sirve para cambiar el texto plano que va entre una etiqueta HTML
/*
 * abierto ?  -> "¿El parámetro abierto es true?"
 * "Cerrar"   -> si la respuesta es sí (true), escribe en texto plano "Cerrar".
 * : "Menú"   -> si la respuesta es no (false), escribe en texto plano "Menú".
 */
}

menuBoton.addEventListener("click", () => { // Vigila cuando haces click
  cambiarMenu(!menu.classList.contains("abierto"));//si el boton no tiene la clase CSS abiero
});

// Cierra el menú al elegir un enlace
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) cambiarMenu(false);
// Evento.target elemento exacto que el ratón o el dedo toca en este caso si se toca un elemento HTML a            
});

// ===== FORMULARIO DE CONTACTO =====
const formulario = document.getElementById("formulario");
const confirmacion = document.getElementById("confirmacion");

// EDITAR: reglas y textos de error. Cada función devuelve "" si el valor es correcto.
// El nombre de cada regla coincide con el id del campo en index.html.
const reglas = {
  nombre: (valor) => (valor ? "" : "Escribe tu nombre."),
  correo: (valor) => {
    if (!valor) return "Escribe tu correo electrónico.";
    const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    return formatoValido ? "" : "Revisa el correo. Ejemplo: nombre@dominio.com";
  },
  mensaje: (valor) =>
    valor.length >= 10 ? "" : "Escribe un mensaje de al menos 10 caracteres.",
};

// Comprueba un campo, muestra su error (si lo hay) y devuelve true si es válido
function validarCampo(id) {
  const campo = document.getElementById(id);
  const error = reglas[id](campo.value.trim());
  document.getElementById(`error-${id}`).textContent = error;
  campo.setAttribute("aria-invalid", String(error !== ""));
  return error === "";
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que la página se recargue
  confirmacion.textContent = "";

  const conError = Object.keys(reglas).filter((id) => !validarCampo(id));
  if (conError.length > 0) {
    document.getElementById(conError[0]).focus(); // lleva al primer error
    return;
  }

  // PENDIENTE: aquí todavía NO se envía nada, solo se muestra la confirmación.
  // Para recibir los mensajes hay que conectar un servidor o servicio de
  // formularios (por ejemplo, con fetch) y confirmar solo si responde bien.
  const nombre = document.getElementById("nombre").value.trim();
  formulario.reset();
  confirmacion.textContent = `Gracias, ${nombre}. Hemos recibido tu mensaje.`;
});

// Al corregir un campo marcado con error, se vuelve a comprobar
formulario.addEventListener("input", (evento) => {
  confirmacion.textContent = "";
  if (evento.target.getAttribute("aria-invalid") === "true") {
    validarCampo(evento.target.id);
  }
});

// ===== AÑO DEL PIE DE PÁGINA =====
document.getElementById("anio").textContent = new Date().getFullYear(); // se escribe el año como texto plano

// ===== TARJETAS DE PRODUCTOS, FILTROS Y CARRITO LATERAL CON LOCALSTORAGE =====
const productos = [
  {
    id: 1,
    nombre: "Camiseta básica de algodón",
    categoria: "Ropa",
    precio: 14.99,
    descripcion: "Corte recto y tejido suave de uso diario.",
    imagen: "img/camiseta.svg"
  },
  {
    id: 2,
    nombre: "Taza de cerámica mate",
    categoria: "Hogar",
    precio: 9.5,
    descripcion: "Capacidad de 320 ml, apta para lavavajillas.",
    imagen: "img/taza.svg"
  },
  {
    id: 3,
    nombre: "Mochila urbana ligera",
    categoria: "Accesorios",
    precio: 29.9,
    descripcion: "Bolsillo interior acolchado para portátil de hasta 15 pulgadas.",
    imagen: "img/mochila.svg"
  }
];

const contenedorFiltros = document.getElementById("filtros-categoria");
const contenedorProductos = document.getElementById("lista-productos");
const carritoBoton = document.getElementById("carrito-boton");
const carritoPanel = document.getElementById("carrito-panel");
const carritoCerrar = document.getElementById("carrito-cerrar");
const carritoContador = document.getElementById("carrito-contador");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");

const formatoPrecio = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR"
});

const CLAVE_CARRITO = "mi-tienda-carrito";

function cargarCarrito() {
  try {
    const guardado = localStorage.getItem(CLAVE_CARRITO);
    if (!guardado) return [];

    const datos = JSON.parse(guardado);
    if (!Array.isArray(datos)) return [];

    return datos
      .map(({ id, cantidad }) => {
        const producto = productos.find((p) => p.id === id);
        if (!producto || !Number.isInteger(cantidad) || cantidad <= 0) return null;
        return { producto, cantidad };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function guardarCarrito() {
  const resumen = carrito.map(({ producto, cantidad }) => ({
    id: producto.id,
    cantidad
  }));
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(resumen));
}

// Estado de la aplicación
let categoriaActiva = "Todas";
let carrito = cargarCarrito();

const categorias = ["Todas", ...new Set(productos.map((p) => p.categoria))];

function cambiarCarrito(abierto) {
  carritoPanel.hidden = !abierto;
  carritoBoton.hidden = abierto;
  carritoBoton.setAttribute("aria-expanded", String(abierto));
  if (abierto) {
    carritoCerrar.focus();
  } else {
    carritoBoton.focus();
  }
}

carritoBoton.addEventListener("click", () => cambiarCarrito(true));
carritoCerrar.addEventListener("click", () => cambiarCarrito(false));

// Cierra el menú o el panel del carrito con la tecla Escape
document.addEventListener("keydown", (evento) => {
  if (evento.key !== "Escape") return;
  if (!carritoPanel.hidden) {
    cambiarCarrito(false);
  } else if (menu.classList.contains("abierto")) {
    cambiarMenu(false);
    menuBoton.focus();
  }
});

function mostrarFiltros() {
  contenedorFiltros.replaceChildren();

  for (const categoria of categorias) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = categoria;
    boton.className = categoria === categoriaActiva ? "filtro activo" : "filtro";
    boton.setAttribute("aria-pressed", String(categoria === categoriaActiva));

    boton.addEventListener("click", () => {
      categoriaActiva = categoria;
      mostrarFiltros();
      filtrarYMostrarProductos();
    });

    contenedorFiltros.append(boton);
  }
}

function filtrarYMostrarProductos() {
  const filtrados =
    categoriaActiva === "Todas"
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaActiva);

  mostrarProductos(filtrados);
}

function mostrarProductos(lista) {
  contenedorProductos.replaceChildren();

  for (const producto of lista) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const img = document.createElement("img");
    img.src = producto.imagen;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.className = "precio";
    precio.textContent = formatoPrecio.format(producto.precio);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = "Añadir";
    boton.addEventListener("click", () => {
      cambiarCantidad(producto.id, 1);
    });

    tarjeta.append(img, titulo, descripcion, precio, boton);
    contenedorProductos.append(tarjeta);
  }
}

function cambiarCantidad(idProducto, cambio) {
  const linea = carrito.find((item) => item.producto.id === idProducto);

  if (linea) {
    linea.cantidad += cambio;
    if (linea.cantidad <= 0) {
      carrito = carrito.filter((item) => item.producto.id !== idProducto);
    }
  } else if (cambio > 0) {
    const producto = productos.find((p) => p.id === idProducto);
    if (producto) {
      carrito.push({ producto, cantidad: 1 });
    }
  }

  guardarCarrito();
  mostrarCarrito();
}

function mostrarCarrito() {
  const unidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  carritoContador.textContent = String(unidades);
  listaCarrito.replaceChildren();

  if (carrito.length === 0) {
    const vacio = document.createElement("li");
    vacio.textContent = "El carrito está vacío.";
    listaCarrito.append(vacio);
    totalCarrito.textContent = `Total: ${formatoPrecio.format(0)}`;
    return;
  }

  let total = 0;

  for (const { producto, cantidad } of carrito) {
    const subtotal = producto.precio * cantidad;
    total += subtotal;

    const fila = document.createElement("li");
    fila.className = "carrito-fila";

    const info = document.createElement("span");
    info.textContent = `${producto.nombre} (${formatoPrecio.format(subtotal)})`;

    const controles = document.createElement("div");
    controles.className = "carrito-controles";

    const btnRestar = document.createElement("button");
    btnRestar.type = "button";
    btnRestar.textContent = "−";
    btnRestar.setAttribute("aria-label", `Quitar una unidad de ${producto.nombre}`);
    btnRestar.addEventListener("click", () => cambiarCantidad(producto.id, -1));

    const textoCantidad = document.createElement("span");
    textoCantidad.textContent = String(cantidad);

    const btnSumar = document.createElement("button");
    btnSumar.type = "button";
    btnSumar.textContent = "+";
    btnSumar.setAttribute("aria-label", `Añadir una unidad de ${producto.nombre}`);
    btnSumar.addEventListener("click", () => cambiarCantidad(producto.id, 1));

    controles.append(btnRestar, textoCantidad, btnSumar);
    fila.append(info, controles);
    listaCarrito.append(fila);
  }

  totalCarrito.textContent = `Total: ${formatoPrecio.format(total)}`;
}

mostrarFiltros();
filtrarYMostrarProductos();
mostrarCarrito();
