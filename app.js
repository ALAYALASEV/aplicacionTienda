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
