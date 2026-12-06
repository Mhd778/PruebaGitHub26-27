//<<<<<<< HEAD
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
////////////////////////////=======
//1. Pedir el dia y el mes de cumpleaños
const dia = Number(prompt("Introduce el día de tu cumpleaños:"));
const mes = Number(prompt("Introduce el mes de tu cumpleaños:"));

//2. Obtener el año actual
const diasDelMes = new Date(2100, mes, 0).getDate();

//2.1 Comprobar si tanto el dia como el mes sean validos
if (
  !Number.isInteger(dia) ||
  !Number.isInteger(mes) ||
  mes < 1 ||
  mes > 12 ||
  dia < 1 ||
  dia > diasDelMes
) {
  console.error("La fecha de cumpleaños introducida no es válida.");
} else {
  const anioActual = new Date().getFullYear();

  //3. Crear un Array para guardar los años
  const aniosEnDomingo = [];

  //4. Recorrer los años desde el actual hasta 2100
  for (let anio = anioActual; anio <= 2100; anio++) {
    const fechaCumple = new Date(anio, mes - 1, dia);

    //5.comprobar si el cumpleaños cae en domingo
    if (fechaCumple.getDay() === 0) {
      aniosEnDomingo.push(anio);
    }
  }
  //6. Mostrar los resultados
  if (aniosEnDomingo.length > 0) {
    alert(
      `Tu cumpleaños caerá en domingo en estos años: ${aniosEnDomingo.join(", ")}`,
    );
  } else {
    alert("No hay años en los que tu cumpleaños caiga en domingo.");
  }
}
>>>>>>> CSS
