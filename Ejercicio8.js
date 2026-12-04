//pedimos los datos al usuario
let entrada = prompt(
  "Introduce tus datos con el formato:\nnombre:apellidos:teléfono:email:codigopostal",
);

// 2. comporbar que el usuario no hay cancelado o dejado campo vacio

if (entrada && entrada.trim() !== "") {
  //separamos la cadena principal usando ":"
  const datos = entrada.split(":");

  //verificamos que existen los 5 campo
  if (datos.length === 5) {
    const apellidos = datos[1].trim();
    const telefono = datos[2].trim();
    const email = datos[3].trim();
    const codigoPostal = datos[4].trim();

    //extraemos el servidor separando el email por "@"
    const partesEmail = email.split("@");
    const servidor =
      partesEmail.length === 2 ? partesEmail[1] : "Formato Email no valido";

    //3.mostrar resultados
    console.log("Código postal: " + codigoPostal);
    console.log("Apellidos: " + apellidos);
    console.log("Email: " + email);
    console.log("Servidor del email: " + servidor);
    console.log("Teléfono: " + telefono);

    alert(
      `Datos extraídos:\n` +
        `• Código postal: ${codigoPostal}\n` +
        `• Apellidos: ${apellidos}\n` +
        `• Email: ${email}\n` +
        `• Servidor: ${servidor}\n` +
        `• Teléfono: ${telefono}`,
    );
  } else {
    alert("Error: Debes introducir exactamente 5 datos separados por ':'");
  }
} else {
  alert("No se introdujeron datos.");
}
