// ===== MENÚ EN MÓVIL Y TABLET =====
const menu = document.getElementById("menu");
const menuBoton = document.getElementById("menu-boton");

function cambiarMenu(abierto) {
  menu.classList.toggle("abierto", abierto);
  menuBoton.setAttribute("aria-expanded", String(abierto));
  menuBoton.textContent = abierto ? "Cerrar" : "Menú";
}

menuBoton.addEventListener("click", () => {
  cambiarMenu(!menu.classList.contains("abierto"));
});

// Cierra el menú al elegir un enlace
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) cambiarMenu(false);
});

// Cierra el menú con la tecla Escape
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("abierto")) {
    cambiarMenu(false);
    menuBoton.focus();
  }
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
document.getElementById("anio").textContent = new Date().getFullYear();

// TARJETAS DE PRODUCTOS DE LA PÁGINA WEB
const productos = [
  {
    id: 1,
    nombre: "Camiseta básica de algodón",
    precio: 14.99,
    descripcion: "Corte recto y tejido suave de uso diario.",
    imagen: "https://placeholder.com"
  },
  {
    id: 2,
    nombre: "Taza de cerámica mate",
    precio: 9.5,
    descripcion: "Capacidad de 320 ml, apta para lavavajillas.",
    imagen: "https://placeholder.com"
  },
  {
    id: 3,
    nombre: "Mochila urbana ligera",
    precio: 29.9,
    descripcion: "Bolsillo interior acolchado para portátil de hasta 15 pulgadas.",
    imagen: "https://placeholder.com"
  }
];

const contenedor = document.getElementById("lista-productos");

const formatoPrecio = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR"
});

function mostrarProductos(lista) {
  contenedor.replaceChildren();

  for (const producto of lista) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const img = document.createElement("img");
    img.src = producto.imagen;
    img.alt = producto.nombre;

    const titulo = document.createElement("h2");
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
      console.log(`Añadido: ${producto.nombre} (id ${producto.id})`);
    });

    tarjeta.append(img, titulo, descripcion, precio, boton);
    contenedor.append(tarjeta);
  }
}

mostrarProductos(productos);
