// Calcula un escenario mensual ficticio, no una previsión validada.
const finanzas = document.querySelector("#finanzas");
if (finanzas) {
  const campos = Array.from(finanzas.querySelectorAll("input"));
  const salida = document.querySelector("#finance-result");
  const error = document.querySelector("#finance-error");
  const moneda = new Intl.NumberFormat("es-ES", {style:"currency",currency:"EUR"});
  function actualizar() {
    if (campos.some(c => c.value === "" || !c.checkValidity() || !Number.isFinite(Number(c.value)))) {
      error.hidden = false; salida.hidden = true; return;
    }
    const [gratis, pro, business, fijo, variable] = campos.map(c => Number(c.value));
    const ingresos = pro*19 + business*49;
    const costes = fijo + (gratis+pro+business)*variable;
    document.querySelector("#finance-income").textContent = moneda.format(ingresos);
    document.querySelector("#finance-cost").textContent = moneda.format(costes);
    document.querySelector("#finance-balance").textContent = moneda.format(ingresos-costes);
    error.hidden = true; salida.hidden = false;
  }
  campos.forEach(c => c.addEventListener("input", actualizar));
  actualizar();
}
