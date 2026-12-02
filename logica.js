// Esperamos a que cargue el DOM
document.addEventListener("DOMContentLoaded", function () {

  // Referencias al DOM
  const inputNumero = document.getElementById("inputNumero");
  const btnCalcular = document.getElementById("btnCalcular");
  const resultado = document.getElementById("resultado");

  // Función para calcular el factorial
  function calcularFactorial(numero) {
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
      factorial = factorial * i;
    }
    return factorial;
  }

  // Función para mostrar mensajes en el DOM
  function mostrarMensaje(texto, tipo) {
    resultado.innerHTML = `<div class="alert alert-${tipo}" role="alert">${texto}</div>`;
  }

  // Evento del botón
  btnCalcular.addEventListener("click", function () {
    let valor = inputNumero.value.trim();
    let numero = Number(valor);

    // Validación: vacío
    if (valor === "") {
      mostrarMensaje("⚠️ Debes ingresar un número.", "warning");
      return;
    }

    // Validación: no es número
    if (isNaN(numero)) {
      mostrarMensaje("❌ El dato ingresado no es un número. Intenta de nuevo.", "danger");
      inputNumero.value = "";
      return;
    }

    // Validación: número negativo o decimal
    if (numero < 0 || !Number.isInteger(numero)) {
      mostrarMensaje("❌ Debes ingresar un entero positivo.", "danger");
      inputNumero.value = "";
      return;
    }

    // Calcular factorial
    let resultadoFactorial = calcularFactorial(numero);

    // Mostrar en el DOM
    mostrarMensaje(`El factorial de ${numero} es: <strong>${resultadoFactorial}</strong>`, "success");

    // Mostrar en consola
    console.log(`Factorial de ${numero} = ${resultadoFactorial}`);
  });
});