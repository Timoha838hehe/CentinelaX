// Demo de CentinelaX: puntúa un pedido de 0 a 100 con reglas sencillas.
// Cada señal sospechosa suma puntos y el total decide la recomendación.
// Las funciones de los apartados 1 a 3 también las usa js/banco.js.

const LIMITE_REVISAR = 40;   // de 40 a 69 puntos: revisar
const LIMITE_BLOQUEAR = 70;  // de 70 a 100 puntos: bloquear
const RIESGO_MINIMO = 4;     // ningún pedido tiene riesgo cero
const PEDIDO_MEDIO = 60;     // gasto medio de la tienda de ejemplo, en euros

// --- 1. Convierte los datos del pedido en una lista de motivos con puntos ---
function calcularMotivos(pedido) {
  const motivos = [];
  const veces = pedido.importe / PEDIDO_MEDIO;

  if (veces >= 10) motivos.push(["Importe muy por encima de lo habitual", 30]);
  else if (veces >= 3) motivos.push(["Importe superior a lo habitual", 15]);

  // Solo miramos si los países coinciden, nunca qué país es
  if (pedido.pais === "distinto") motivos.push(["El país de envío no es el de la tarjeta", 25]);

  if (pedido.hora >= 1 && pedido.hora <= 5) motivos.push(["Pedido hecho de madrugada", 10]);

  if (pedido.intentos >= 4) motivos.push(["Cuatro o más intentos de pago", 30]);
  else if (pedido.intentos === 3) motivos.push(["Tres intentos de pago", 15]);
  else if (pedido.intentos === 2) motivos.push(["Dos intentos de pago", 5]);

  return motivos;
}

// --- 2. Suma los puntos de todos los motivos (como mucho salen 99) ---
function sumarPuntos(motivos) {
  return motivos.reduce((total, [, puntos]) => total + puntos, RIESGO_MINIMO);
}

// --- 3. Traduce la puntuación a una recomendación ---
function decidir(puntos, revisar = LIMITE_REVISAR, bloquear = LIMITE_BLOQUEAR) {
  if (puntos >= bloquear) return "bloquear";
  if (puntos >= revisar) return "revisar";
  return "aprobar";
}

// --- 4. La página ---
const EJEMPLOS = {
  normal:  { importe: 45,  pais: "coincide", hora: 18, intentos: 1 },
  regalo:  { importe: 190, pais: "distinto", hora: 12, intentos: 1 },
  robada:  { importe: 320, pais: "distinto", hora: 3,  intentos: 5 },
};

const DECISIONES = {
  aprobar:  { titulo: "Aprobar", texto: "Puedes preparar el envío con tranquilidad." },
  revisar:  { titulo: "Revisar", texto: "Escribe o llama al cliente antes de enviar." },
  bloquear: { titulo: "Bloquear", texto: "Recomendamos no enviarlo. La decisión es tuya." },
};

const simulador = document.querySelector("#simulador");
const campos = simulador.elements;
const tarjeta = document.querySelector("#pago");

function actualizar() {
  const pedido = {
    importe: Number(campos.importe.value),
    pais: campos.pais.value,
    hora: Number(campos.hora.value),
    intentos: Number(campos.intentos.value),
  };

  const motivos = calcularMotivos(pedido);
  const puntos = sumarPuntos(motivos);
  const resultado = decidir(puntos); // "aprobar", "revisar" o "bloquear"

  document.querySelector("#v-importe").textContent = pedido.importe.toLocaleString("es-ES") + " €";
  document.querySelector("#v-hora").textContent = pedido.hora + ":00";
  document.querySelector("#v-intentos").textContent = pedido.intentos;

  // El ancho del paisaje son 100 puntos, así que la posición es un porcentaje.
  // clamp evita que la tarjeta se salga por los bordes.
  tarjeta.textContent = puntos;
  tarjeta.style.left = `clamp(56px, ${puntos}%, calc(100% - 56px))`;

  document.querySelector("#sello").className = "sello " + resultado;
  document.querySelector("#decision-titulo").textContent = `${DECISIONES[resultado].titulo}: ${puntos} de 100`;
  document.querySelector("#decision-texto").textContent = DECISIONES[resultado].texto;

  const lista = document.querySelector("#motivos");
  lista.replaceChildren();
  const filas = motivos.length ? motivos : [["Ninguna señal sospechosa", 0]];
  for (const [texto, valor] of filas) {
    const fila = document.createElement("li");
    const cifra = document.createElement("b");
    cifra.textContent = "+" + valor;
    fila.append(texto, cifra);
    lista.append(fila);
  }
}

function marcarEjemplo(nombre) {
  document.querySelectorAll("[data-ejemplo]").forEach((boton) => {
    boton.setAttribute("aria-pressed", boton.dataset.ejemplo === nombre);
  });
}

// Reinicia la animación de salto quitando y poniendo la clase
function saltar() {
  tarjeta.classList.remove("salta");
  void tarjeta.offsetWidth; // obliga al navegador a notar el cambio
  tarjeta.classList.add("salta");
}

document.querySelectorAll("[data-ejemplo]").forEach((boton) => {
  boton.addEventListener("click", () => {
    const ejemplo = EJEMPLOS[boton.dataset.ejemplo];
    for (const nombre in ejemplo) campos[nombre].value = ejemplo[nombre];
    marcarEjemplo(boton.dataset.ejemplo);
    actualizar();
    saltar();
  });
});

// Si el usuario mueve un control, ya no estamos en ningún ejemplo
simulador.addEventListener("input", () => {
  marcarEjemplo(null);
  actualizar();
});

actualizar();
