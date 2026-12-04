//1. Obtener fecha de Hoy

let fechaHoy = new Date();

//2. Crear la fecha de fin de curso ( 22 de Junio)

let fechaFinCurso = new Date(fechaHoy.getFullYear(), 5, 22);

//3. Si el 22 de junio ya ha pasado, usa el año siguiente

if (fechaHoy > fechaFinCurso) {
  fechaFinCurso = new Date(fechaHoy.getFullYear(), +1, 5, 22);
}

//4. Calcular la diferencia entre las dos fechas

let diferencia = fechaHoy - fechaFinCurso;

//5. Convertir milisegundos a dias

const diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

//6. Mostrar el resultado

console.log(`Quedan ${diasRestantes} dias para fin de Curso.`);
console.log(`La fecha actual es ${fechaHoy}`);
