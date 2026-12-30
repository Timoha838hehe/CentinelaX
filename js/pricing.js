// Plan más barato que admite el volumen mensual de pedidos.
(() => {
  const planes = [
    { nombre: "Gratis", precio: 0, pedidos: 50 },
    { nombre: "Pro", precio: 19, pedidos: 1000 },
    { nombre: "Business", precio: 49, pedidos: 5000 },
  ];

  const recomendador = document.querySelector("#recomendador");
  const entrada = document.querySelector("#pedidos");
  const resultado = document.querySelector("#plan-recomendado");

  // No produce errores si el bloque HTML aún no está en esta página.
  if (!recomendador || !entrada || !resultado) return;

  function recomendar() {
    const pedidos = Number(entrada.value);
    if (entrada.value.trim() === "" || pedidos < 0 || !Number.isSafeInteger(pedidos)) {
      resultado.textContent = "Escribe un número entero de pedidos, por ejemplo 300.";
      return;
    }

    // Los planes están ordenados por precio.
    const plan = planes.find((p) => pedidos <= p.pedidos);
    resultado.textContent = plan
      ? `Tu plan es ${plan.nombre}: ${plan.precio} € al mes, hasta ${plan.pedidos.toLocaleString("es-ES")} pedidos.`
      : "Tienes más de 5.000 pedidos al mes. Escríbenos y lo vemos.";
  }

  entrada.addEventListener("input", recomendar);
  recomendador.hidden = false;
  recomendar();
})();
