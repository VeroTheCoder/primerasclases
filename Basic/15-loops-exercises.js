//crea un bucle que imprima todos los numeros del 1 al 20
for (let i = 1; i <= 20; i++) {
  console.log(i);
}
// crea un bucle que sume todos los numeros del 1 al 100 y muestre el resultado
let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log("Suma de 1 a 100:", suma);
// crear un bucle que imprima todos los numeros pares entre el 1 y el 50
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log("Número par:", i);
  }
}
// usar un bucle para imprimir cada nombre de un array
let nombres = ["Vero", "Gonzalez", "Angel", "C"];
for (let i = 0; i < nombres.length; i++) {
  console.log("Nombre:", nombres[i]);
}
//blucle que cuente el numero de vocales en una cadena de texto
let texto = "Hola, Vero!";
let contadorVocales = 0;
for (let i = 0; i < texto.length; i++) {
  let letra = texto[i].toLowerCase();
  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    contadorVocales++;
  }
}
console.log("El número de vocales para ¡Hola, Vero! es:", contadorVocales);
//usar un bucle para multiplicar todos los numeros de un array
let numeros = [1, 2, 3, 4, 5];
let producto = 1;
for (let i = 0; i < numeros.length; i++) {
  producto *= numeros[i];
}
console.log("El producto de los números es:", producto);

//bucle que imprima la tabla de multiplicar del 5
let numero = 5;
for (let i = 0; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}
// usar un bucle para invertir una cadena de texto
let cadena = "¡Hola, Vero! Vamos a invertir esta cadena!";
let cadenaInvertida = "";
for (let i = cadena.length - 1; i >= 0; i--) {
  cadenaInvertida += cadena[i];
}
console.log("Cadena invertida:", cadenaInvertida);
// usar otro bucle diferente al for para invertir una cadena de texto
let cadena2 = "¡Hola, Vero! Vamos a invertir esta cadena!";
let cadenaInvertida2 = "";
let j = cadena2.length - 1;
while (j >= 0) {
  cadenaInvertida2 += cadena2[j];
  j--;
}
//bucle para generar los primeros 10 numeros de la secuencia de Fibonacci
let fibonacci = [0, 1];
for (let i = 2; i < 10; i++) {
  fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}
console.log("Primeros 10 números de Fibonacci:", fibonacci);
