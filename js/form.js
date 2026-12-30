// Validación del formulario de contacto. Todo ocurre en el navegador:
// los datos no se envían ni se guardan en ningún sitio.

const formulario = document.querySelector("#contacto");
const exito = document.querySelector("#exito");
const mensaje = document.querySelector("#mensaje");
const MINIMO_MENSAJE = 20;

// Cada regla recibe el campo y devuelve un texto de error, o "" si está bien
const reglas = {
  nombre: (campo) =>
    campo.value.trim().length >= 2 ? "" : "Escribe tu nombre.",
  email: (campo) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campo.value.trim())
      ? "" : "Escribe un correo completo, como nombre@tienda.com.",
  motivo: (campo) =>
    campo.value ? "" : "Elige un motivo.",
  empresa: (campo) =>
    formulario.motivo.value === "demo" && !campo.value.trim()
      ? "Para preparar la demostración necesitamos el nombre de tu tienda." : "",
  mensaje: (campo) =>
    campo.value.trim().length >= MINIMO_MENSAJE
      ? "" : `Cuéntanos un poco más: mínimo ${MINIMO_MENSAJE} caracteres.`,
  privacidad: (campo) =>
    campo.checked ? "" : "Tienes que aceptar la política de privacidad.",
};

function validarCampo(nombre) {
  const campo = formulario.elements[nombre];
  const error = reglas[nombre](campo);
  document.querySelector(`#error-${nombre}`).textContent = error;
  campo.setAttribute("aria-invalid", error !== "");
  return error === "";
}

function contarCaracteres() {
  document.querySelector("#contador").textContent = `${mensaje.value.trim().length} caracteres`;
}

for (const nombre in reglas) {
  const campo = formulario.elements[nombre];
  // Avisamos al salir del campo...
  campo.addEventListener("blur", () => {
    if (campo.value || campo.getAttribute("aria-invalid")) validarCampo(nombre);
  });
  // ...y si ya había un error, lo quitamos en cuanto se corrige
  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") validarCampo(nombre);
  });
}

formulario.motivo.addEventListener("change", () => {
  const esDemo = formulario.motivo.value === "demo";
  document.querySelector("#empresa-opcional").textContent = esDemo ? "" : "(opcional)";
  validarCampo("empresa");
});

mensaje.addEventListener("input", contarCaracteres);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // no hay servidor: evitamos que se recargue la página

  const conError = Object.keys(reglas).filter((nombre) => !validarCampo(nombre));
  if (conError.length > 0) {
    formulario.elements[conError[0]].focus(); // llevamos al primer fallo
    return;
  }

  document.querySelector("#exito-nombre").textContent = formulario.nombre.value.trim();
  document.querySelector("#exito-email").textContent = formulario.email.value.trim();
  document.querySelector("#exito-motivo").textContent = formulario.motivo.selectedOptions[0].textContent;
  document.querySelector("#exito-mensaje").textContent = formulario.mensaje.value.trim();
  formulario.hidden = true;
  exito.hidden = false;
  exito.focus();
});

document.querySelector("#otro-mensaje").addEventListener("click", () => {
  formulario.reset();
  contarCaracteres();
  document.querySelector("#empresa-opcional").textContent = "(opcional)";
  exito.hidden = true;
  formulario.hidden = false;
  formulario.nombre.focus();
});

// Los botones "Pedir una demo" enlazan a contact.html?motivo=demo
if (new URLSearchParams(location.search).get("motivo") === "demo") {
  formulario.motivo.value = "demo";
  document.querySelector("#empresa-opcional").textContent = "";
}
