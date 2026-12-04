//Pedimos el nombre y los apellidos
let nombreCompleto = prompt("Itroduce tu nombre y tus dos apellidos: ");

//1. Longitud sin espacios
console.log("Longitud: " + nombreCompleto.replaceAll(" ", "").length);

//2. minusculas y mayusculas
console.log("Minusculas: " + nombreCompleto.toLocaleLowerCase());
console.log("Mayusculas: " + nombreCompleto.toLocaleUpperCase());

//3. dividimos el nombre y los apellidos
let datos = nombreCompleto.split(" ");

console.log("Nombre: " + datos[0]);
console.log("Apellido 1: " + datos[1]);
console.log("Apellidos 2:" + datos[2]);

//4. Usuario: inicial nombre + primer apellido + inicial segundo apellido
let usuario1 =
  datos[0].charAt(0).toUpperCase() +
  datos[0].charAt(2).toLowerCase() +
  datos[0].charAt(6).toLowerCase();

console.log("Usuario 1: " + usuario1);

// 5. Usuario: tres primeras letras de cada palabra
let usuario2 =
  datos[0].substring(0, 3) +
  datos[1].substring(0, 3) +
  datos[2].substring(0, 3);

console.log("Usuario 2: " + usuario2);
