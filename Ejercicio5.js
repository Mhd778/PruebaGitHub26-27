//Modifica el ejercicio anterior de la siguiente forma:
//Si el usuario introduce el nombre correcto pero no el apellido, se le pedirá que introduzca el apellido.

let nombreCorrecto = "Adolfo";
let apellidoCorrecto = "Suarez";
//Crea un control parental para que no se pueda entrar en una página.

let respuesta = prompt(
  "¿Cuál fue el primer presidente de la democracia española?",
);
do {
  if (respuesta !== nombreCorrecto + " " + apellidoCorrecto) {
    //Si la respuesta no es correcta, se entra en el bucle.
    if (respuesta === nombreCorrecto) {
      //  Si la respuesta es el nombre correcto, se le pide el apellido.
      respuesta = prompt(
        "Te falta el apellido. ¿Cuál fue el primer presidente de la democracia española?",
      );
    } else if (respuesta === apellidoCorrecto) {
      //Si la respuesta es el apellido correcto, se le pide el nombre.
      respuesta = prompt(
        "Te falta el nombre. ¿Cuál fue el primer presidente de la democracia española?",
      );
    } else {
      // Si la respuesta es incorrecta, se le pide que lo intente de nuevo.
      respuesta = prompt(
        "ERROR. Inténtelo de nuevo. ¿Cuál fue el primer presidente de la democracia española?",
      );
    }
  }
} while (respuesta !== nombreCorrecto + " " + apellidoCorrecto); //Mientras la respuesta no sea correcta, se seguirá preguntando.

alert("Acceso permitido.");