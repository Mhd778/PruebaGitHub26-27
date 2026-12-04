<<<<<<< HEAD
//Crea un programa que pida al usuario que introduzca una edad y muestre el siguiente mensaje en función del número introducido:
//comprobar que no se meta un número negativo, si es así mostrar un mensaje de error y no hacer nada más.

let edad = prompt("Introduce tu edad:");

if(edad < 0){
    alert("Error: No se puede introducir una edad negativa."); // Si la edad es negativa, mostrar un mensaje de error
}else if(edad < 12){ // Si la edad es menor que 12
    alert("Eres un niño.");
}else if(edad > 13 && edad < 26){ // Si la edad es mayor que 13 y menor que 26
    alert("Eres un adolescente.");
}else if(edad > 27 && edad < 60){   // Si la edad es mayor que 27 y menor que 60
    alert("Eres un adulto.");
}else{
    alert("Eres un Jubilado.");
}
=======
//Mostrar el menu de opciones

const opcion = parseInt(
  prompt(
    "Calculadora Matematica\n\n" +
      "1. Potencia\n" +
      "2. Raiz Cuadrada\n" +
      "3. Redondeo\n" +
      "4. Trigonometria\n" +
      "Selecciona una Opcion (1-4): ",
  ),
);

//Comprobar la opcion selecionada

switch (opcion) {
  //Opcion 1: Potencia
  case 1: {
    const base = Number(prompt("Introduce la base: "));
    const exponente = Number(prompt("Introduce el exponente: "));

    const resultado = Math.pow(base, exponente);
    //const resultado = base ** exponente;

    alert(
      "La potencia de " +
        base +
        " elevado a " +
        exponente +
        " es: " +
        resultado,
    );
    break;
  }

  //Opcion 2: Rais Cuadrada
  case 2:
    {
      const numero = Number(prompt("Introduce un numero no negativo: "));

      if (numero >= 0) {
        const resultado = Math.sqrt(numero);

        alert("La raiz cuadrada de " + numero + " es: " + resultado);
      } else {
        alert("Error: debes introducir un numero no negativo.");
      }
    }
    break;

  //Opcion 3: Redon
  // deo

  case 3:
    {
      const decimal = Number(prompt("Introduce un numero decimal: "));

      const redondeoNormal = Math.round(decimal);
      const redondeoAlta = Math.ceil(decimal);
      const redondeoBaja = Math.floor(decimal);

      alert(
        "Numero introducido: " +
          decimal +
          "\nRedondeo Normal: " +
          redondeoNormal +
          "\nRedondeo al Alza: " +
          redondeoAlta +
          "\nRedondeo a la baja: " +
          redondeoBaja,
      );
    }
    break;

  // Opcion 4: Trigenometria

  case 4:
    {
      const angulo = Number(
        prompt("Introduce un angulo entre 0 y 360 grados: "),
      );

      if (angulo >= 0 && angulo <= 360) {
        //convertir grados a redianes
        const radianes = (angulo * Math.PI) / 180;

        const seno = Math.sin(radianes);
        const coseno = Math.cos(radianes);

        //Comprobar si la tangente esta definida

        const tangente =
          Math.abs(coseno) < 1e-10 ? "No definida" : Math.tan(radianes);

        alert(
          "Angulo: " +
            angulo +
            " Grados" +
            "\nSeno: " +
            seno.toFixed(4) +
            "\nCoseno: " +
            coseno.toFixed(4) +
            "\nTagente: " +
            (typeof tangente === "number" ? tangente.toFixed(4) : tangente),
        );
      }
    }
    break;

  //Opcion Incorrecta

  default:
    alert("Opcion Incorrecta. Selecciona un numero del 1 al 4.");
    break;
}
>>>>>>> CSS
