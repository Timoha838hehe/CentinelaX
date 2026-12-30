// Menú desplegable para móvil. Se carga en todas las páginas.
const botonMenu = document.querySelector(".boton-menu");
const navegacion = document.querySelector(".navegacion");

// La clase "js" avisa al CSS de que puede plegar el menú.
// Si JavaScript falla, el menú se queda siempre visible.
document.documentElement.classList.add("js");

function cambiarMenu(abierto) {
  navegacion.classList.toggle("abierta", abierto);
  botonMenu.setAttribute("aria-expanded", abierto);
}

botonMenu.addEventListener("click", () => {
  cambiarMenu(!navegacion.classList.contains("abierta"));
});

// La tecla Escape cierra el menú y devuelve el foco al botón
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && navegacion.classList.contains("abierta")) {
    cambiarMenu(false);
    botonMenu.focus();
  }
});
