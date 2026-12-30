// Banco de pruebas de la demo.
// Inventa 1.000 pedidos, los puntúa con las funciones de js/demo.js y cuenta qué pasaría
// con los límites que elija el usuario.

const TOTAL = 1000;
const FRAUDE = 0.05; // 5 %: mucho más que en la realidad, para que se vea bien
const COLORES = { aprobar: "#7fd6b8", revisar: "#ffd24a", bloquear: "#ff7d92" };

const lienzo = document.querySelector("#campo-pruebas");
const pincel = lienzo.getContext("2d");
const controlRevisar = document.querySelector("#limite-revisar");
const controlBloquear = document.querySelector("#limite-bloquear");
let pedidos = [];

// --- 1. Inventar pedidos ---
const entre = (minimo, maximo) => minimo + Math.random() * (maximo - minimo);
const conProbabilidad = (p) => Math.random() < p;

function crearPedido() {
  const esFraude = conProbabilidad(FRAUDE);
  const pedido = esFraude
    ? { // los estafadores suelen comprar caro, de madrugada y con varios intentos
        importe: entre(80, 1200),
        pais: conProbabilidad(0.75) ? "distinto" : "coincide",
        hora: conProbabilidad(0.5) ? Math.floor(entre(1, 6)) : Math.floor(entre(0, 24)),
        intentos: Math.floor(entre(1, 7)),
      }
    : { // los clientes, casi siempre, hacen pedidos normales
        importe: conProbabilidad(0.12) ? entre(180, 900) : entre(5, 170),
        pais: conProbabilidad(0.08) ? "distinto" : "coincide",
        hora: conProbabilidad(0.05) ? Math.floor(entre(1, 6)) : Math.floor(entre(8, 24)),
        intentos: conProbabilidad(0.1) ? Math.floor(entre(2, 5)) : 1,
      };

  return {
    esFraude,
    puntos: sumarPuntos(calcularMotivos(pedido)),
    // Posición del punto: un poco de azar para que no se tapen unos a otros
    x: entre(-1.8, 1.8),
    y: entre(0.06, 0.94),
  };
}

// --- 2. Contar qué pasaría ---
function contar(revisar, bloquear) {
  const cuenta = { frenados: 0, colados: 0, molestados: 0, bloqueados: 0 };
  for (const pedido of pedidos) {
    const decision = decidir(pedido.puntos, revisar, bloquear);
    if (pedido.esFraude) {
      decision === "aprobar" ? cuenta.colados++ : cuenta.frenados++;
    } else {
      if (decision === "revisar") cuenta.molestados++;
      if (decision === "bloquear") cuenta.bloqueados++;
    }
  }
  return cuenta;
}

// --- 3. Dibujar ---
function dibujar(revisar, bloquear) {
  const ancho = lienzo.clientWidth;
  const alto = lienzo.clientHeight;
  const densidad = window.devicePixelRatio || 1; // para que se vea nítido en el móvil
  lienzo.width = ancho * densidad;
  lienzo.height = alto * densidad;
  pincel.scale(densidad, densidad);

  const aPixeles = (puntos) => (puntos / 100) * ancho;

  // Las tres zonas
  pincel.fillStyle = COLORES.aprobar;
  pincel.fillRect(0, 0, ancho, alto);
  pincel.fillStyle = COLORES.revisar;
  pincel.fillRect(aPixeles(revisar), 0, ancho, alto);
  pincel.fillStyle = COLORES.bloquear;
  pincel.fillRect(aPixeles(bloquear), 0, ancho, alto);

  // Los dos límites
  pincel.strokeStyle = "#1d1433";
  pincel.lineWidth = 3;
  pincel.setLineDash([9, 7]);
  for (const limite of [revisar, bloquear]) {
    pincel.beginPath();
    pincel.moveTo(aPixeles(limite), 0);
    pincel.lineTo(aPixeles(limite), alto);
    pincel.stroke();
  }
  pincel.setLineDash([]);

  // Los pedidos: primero los clientes y encima los fraudes
  const enOrden = [...pedidos].sort((a, b) => a.esFraude - b.esFraude);
  for (const pedido of enOrden) {
    pincel.beginPath();
    pincel.arc(aPixeles(pedido.puntos + pedido.x), pedido.y * alto, pedido.esFraude ? 5.5 : 3.5, 0, Math.PI * 2);
    pincel.fillStyle = pedido.esFraude ? "#1d1433" : "rgb(255 255 255 / .85)";
    pincel.fill();
  }
}

// --- 4. Actualizar la página ---
function actualizarBanco() {
  const revisar = Number(controlRevisar.value);
  const bloquear = Number(controlBloquear.value);
  const cuenta = contar(revisar, bloquear);

  document.querySelector("#v-revisar").textContent = revisar;
  document.querySelector("#v-bloquear").textContent = bloquear;
  for (const nombre in cuenta) {
    document.querySelector("#" + nombre).textContent = cuenta[nombre];
  }
  dibujar(revisar, bloquear);
}

function nuevosPedidos() {
  pedidos = Array.from({ length: TOTAL }, crearPedido);
  actualizarBanco();
}

// Un límite empuja al otro: nunca se pueden cruzar
controlRevisar.addEventListener("input", () => {
  if (Number(controlBloquear.value) < Number(controlRevisar.value) + 5) {
    controlBloquear.value = Number(controlRevisar.value) + 5;
  }
  actualizarBanco();
});
controlBloquear.addEventListener("input", () => {
  if (Number(controlRevisar.value) > Number(controlBloquear.value) - 5) {
    controlRevisar.value = Number(controlBloquear.value) - 5;
  }
  actualizarBanco();
});

document.querySelector("#nuevos-pedidos").addEventListener("click", nuevosPedidos);
document.querySelector("#recomendado").addEventListener("click", () => {
  controlRevisar.value = LIMITE_REVISAR;
  controlBloquear.value = LIMITE_BLOQUEAR;
  actualizarBanco();
});
window.addEventListener("resize", actualizarBanco);

nuevosPedidos();
