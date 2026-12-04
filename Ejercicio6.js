//Pedimos numero al usuario

const numero = Number(prompt("Introduce un numero entero: "));

//Comprobamos que sea un numero entero valido
if (Number.isInteger(numero)) {
  //1. Valor exponencial
  const exponencial = numero.toExponential();

  //2. Numero con 4 decimales

  const decimales = numero.toFixed(4);

  //3. COnversion a binario
  const binario = numero.toString(2);

  //4. Conversion a octal
  const octal = numero.toString(8);

  //5. conversion a hexadecimal
  const hexadecimal = numero.toString(16);

  //mostramos los resultados

  console.log("Valor exponencial: " + exponencial);
  console.log("Con 4 decimales: " + decimales);
  console.log("En binario: " + binario);
  console.log("En octal: " + octal);
  console.log("En hexadecimal: " + hexadecimal);
} else {
  console.log("Error: introduce un número entero válido.");
}
