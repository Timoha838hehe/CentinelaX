// Blog de CentinelaX: carga las noticias desde data/blog.json y las filtra por categoría.

const listaNoticias = document.querySelector("#noticias");
const zonaFiltros = document.querySelector("#filtros");
const estado = document.querySelector("#resultados");

let noticias = []; // Aquí se guardan las noticias cuando llega el JSON

// Crea una etiqueta HTML con una clase y un texto.
// textContent escribe texto plano, así nada del JSON se ejecuta como código.
function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Pasa "2026-12-30" a "30 de diciembre de 2026"
function formatearFecha(fecha) {
  const opciones = { day: "numeric", month: "long", year: "numeric" };
  return new Date(fecha + "T00:00:00").toLocaleDateString("es-ES", opciones);
}

// Construye la tarjeta completa de una noticia
function crearTarjeta(noticia) {
  const tarjeta = crear("article", "ficha entrada"); // clases de style.css y blog.css
  tarjeta.append(
    crear("span", "etiqueta", noticia.categoria),
    crear("p", "nota fecha", formatearFecha(noticia.fecha)),
    crear("h2", "", noticia.titulo),
    crear("p", "", noticia.resumen)
  );

  const detalle = crear("details");
  detalle.append(crear("summary", "", "Leer la noticia"));
  noticia.texto.forEach((parrafo) => detalle.append(crear("p", "", parrafo)));

  if (noticia.fuentes.length > 0) {
    const listaFuentes = crear("ul");
    noticia.fuentes.forEach((fuente) => {
      const enlace = crear("a", "", fuente.nombre);
      enlace.href = fuente.url;
      const punto = crear("li");
      punto.append(enlace);
      listaFuentes.append(punto);
    });
    detalle.append(crear("h3", "", "Fuentes"), listaFuentes);
  }

  tarjeta.append(detalle);
  return tarjeta;
}

// Muestra solo las noticias de la categoría elegida
function mostrar(categoria) {
  const visibles = noticias.filter(
    (noticia) => categoria === "Todas" || noticia.categoria === categoria
  );
  listaNoticias.replaceChildren(...visibles.map(crearTarjeta));
  estado.textContent = visibles.length === 1 ? "1 noticia" : visibles.length + " noticias";

  // Marca el botón activo, también para los lectores de pantalla
  zonaFiltros.querySelectorAll("button").forEach((boton) => {
    boton.setAttribute("aria-pressed", String(boton.textContent === categoria));
  });
}

// Crea un botón por categoría. Set elimina las repetidas.
function crearFiltros() {
  const categorias = ["Todas", ...new Set(noticias.map((noticia) => noticia.categoria))];
  categorias.forEach((categoria) => {
    const boton = crear("button", "", categoria);
    boton.type = "button";
    boton.addEventListener("click", () => mostrar(categoria));
    zonaFiltros.append(boton);
  });
}

// Punto de partida: pide el JSON y, cuando llega, pinta la página
async function iniciar() {
  try {
    const respuesta = await fetch("../data/blog.json");
    if (!respuesta.ok) throw new Error("Error " + respuesta.status);
    noticias = await respuesta.json();
    noticias.sort((a, b) => b.fecha.localeCompare(a.fecha)); // La más reciente, primero
    crearFiltros();
    mostrar("Todas");
  } catch (error) {
    estado.textContent = "No se han podido cargar las noticias. Inténtalo de nuevo más tarde.";
    console.error(error);
  }
}

iniciar();
