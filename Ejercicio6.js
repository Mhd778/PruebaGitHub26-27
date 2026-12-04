//Modifica el programa 4 que utilizaba if-else para que realice la misma operación pero utilizando un switch

//Crea un programa que pida al usuario que introduzca una edad y muestre el siguiente mensaje en función del número introducido:

let edad = prompt("Introduce tu edad:");


switch (true) {
    case (edad < 0):
        alert("Error: No se puede introducir una edad negativa."); // Si la edad es negativa, mostrar un mensaje de error
        break;
    case (edad < 12): // Si la edad es menor que 12
        alert("Eres un niño.");
        break;
    case (edad > 13 && edad < 26): // Si la edad es mayor que 13 y menor que 26
        alert("Eres un adolescente.");
        break;
    case (edad > 27  && edad <60):   // Si la edad es mayor que 27 y menor que 60
        alert("Eres un adulto.");
        break;
    default:
        alert("Eres un Jubilado.");
        break;
}
