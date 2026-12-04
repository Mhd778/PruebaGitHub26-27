for (let hora = 9; hora <= 21; hora++) {
  for (let minuto = 0; minuto < 60; minuto += 5) {
    document.write(
      "La hora es: " +
        hora.toString().padStart(2, "0") +
        ":" +
        minuto.toString().padStart(2, "0") +
        " <br>",
    );
  }
}