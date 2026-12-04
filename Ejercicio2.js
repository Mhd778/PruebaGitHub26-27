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
