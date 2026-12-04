//1. Pedir el radio al Usuario
const radio = Number(prompt("Introduce el valor del radio en cm: "));

//2. Comprobar que el radio es valido

if (Number.isFinite(radio) && radio >= 0) {
  //3. Obtener el valor PI
  const pi = Math.PI;

  //4. Realizar los calculos
  const diametro = radio * 2;

  const perimetro = 2 * pi * radio;

  const areaCirculo = pi * Math.pow(radio, 2);

  const areaSfera = 4 * pi * Math.pow(radio, 2);

  const volumenSfera = (4 / 3) * pi * Math.pow(radio, 3);

  //5. Mostrar los resultado

  alert(
    "Resultado Geometricos \n\n" +
      "Radio: " +
      radio +
      " cm\n" +
      "Diametro: " +
      diametro.toFixed(2) +
      " cm\n" +
      "Perimetro: " +
      perimetro.toFixed(2) +
      " cm\n" +
      "Area del circulo: " +
      areaCirculo.toFixed(2) +
      " cm²\n" +
      "Area de la Esfera: " +
      areaSfera.toFixed(2) +
      " cm²\n" +
      "Volumen de la esfera: " +
      volumenSfera.toFixed(2) +
      " cm²",
  );
} else {
  alert("Error: introduce un radio válido (número igual o superior a 0).");
}
