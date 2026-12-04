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