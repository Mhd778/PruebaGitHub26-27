//Realiza un programa que solicite, un nombre de una jugadora de fútbol de la selección y que responda si está convocada o no para el siguiente partido. La lista de convocadas es: Luisa, Maria, Carlota, Ana, Martina y Claudia.

let jugadorasConvocadas = [
  "Luisa",
  "Maria",
  "Carlota",
  "Ana",
  "Martina",
  "Claudia",
]; // Array con los nombres de las jugadoras convocadas

let jugadora = prompt("Introduce el nombre de la jugadora de fútbol:");

for (let i = 0; i < jugadorasConvocadas.length; i++) {
  // Recorremos el array de jugadoras
  if (jugadora === jugadorasConvocadas[i]) {
    // Si encontramos la jugadora en el array
    alert(
      "La jugadora " +
        jugadorasConvocadas[i] +
        " está convocada para el siguiente partido.",
    ); // Mostramos un mensaje de confirmación
    break;
  } else if (i === jugadorasConvocadas.length - 1) {
    // Si llegamos al final del array y no encontramos la jugadora
    alert(
      "La jugadora " +
        jugadorasConvocadas[i] +
        " no está convocada para el siguiente partido.",
    ); // Mostramos un mensaje de error
    jugadora = prompt("Introduce el nombre de la jugadora de fútbol:"); // Pedimos al usuario que introduzca otro nombre
  }
}
