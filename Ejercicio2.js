let nombre = "Mohamed";
let apellido = "Maous";
let edad = 38;
let cumpleanios = 1989;

alert("Hola, mi llamo '" + nombre + "' y mi appellido es '" + apellido + "'.");
alert(nombre + "\n" + apellido);
alert(edad + cumpleanios);
alert(nombre + apellido + edad + cumpleanios);

//Ejercicio 3: Comparación de igualdad y estricta igualdad

let operacion1 = 10 == 10;
alert("La Operacion 10 == 10: " + operacion1);

let operacio2 = 10 === 10;
alert("La operacion 10 === 10: " + operacio2);

let operacion3 = 10 === 10.0;
alert("La operacion 10 === 10.0: " + operacion3);

let operacion4 = "Laura" == "laura";
alert("Laura == laura: " + operacion4);

let operacion5 = "Laura" > "laura";
alert("Laura > laura: " + operacion5);

let operacion6 = "Laura" < "laura";
alert("Laura < laura: " + operacion6);

let operacion7 = "123" == 123;
alert("'123' == 123: " + operacion7);

let operacion8 = "123" === 123;
alert("'123' === 123: " + operacion8);

let operacion9 = parseInt("123") === 123;
alert("parsInt('123' === 123: " + operacion9);
