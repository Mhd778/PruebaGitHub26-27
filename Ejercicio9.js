function calcular() {
  let numero = document.getElementById("numero").value.toUpperCase();

  let letras = "TRWAGMYFPDXBNJZSQVHLCKE";

  // Si es un NIE, sustituimos la primera letra
  if (numero.charAt(0) == "X") {
    numero = numero.replace("X", "0");
  } else if (numero.charAt(0) == "Y") {
    numero = numero.replace("Y", "1");
  } else if (numero.charAt(0) == "Z") {
    numero = numero.replace("Z", "2");
  }

  // Calculamos la letra
  let resto = parseInt(numero) % 23;

  let resultado = letras.charAt(resto);

  // Mostramos la letra
  document.getElementById("letra").value = resultado;
}
