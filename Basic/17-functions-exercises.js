//considerar diferentes sintaxis de funciones
// funcion que reciba dos numeros y retorne su suma
function suma(a, b) {
  return a + b;
}
console.log("Suma de 5 y 10:", suma(5, 10));
// funcion que reciba un array de numeros y retorne el mayor de esos numeros
let myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function mayorDeArray(myArray) {
  let mayor = myArray[0];
  for (let i = 0; i < myArray.length; i++) {
    if (myArray[i] > mayor) {
      mayor = myArray[i];
    }
  }
  return mayor;
}
console.log("El mayor de los números es:", mayorDeArray(myArray));

// Otra forma de hacerlo con Math.max
function mayorDeArray2(myArray) {
  return Math.max(...myArray);
}
console.log(
  `El mayor de los números es ${mayorDeArray2(myArray)} usando Math.max`
);

// funcion que reciba un string y retorne el numero de vocales
let myString = "¡Hola, Vero! Vamos a contar las vocales en esta cadena!";
function contarVocales(myString) {
  let contador = 0;
  const vocales = "aeiouáéíóúAEIOUÁÉÍÓÚ";
  for (let i = 0; i < myString.length; i++) {
    if (vocales.includes(myString[i])) {
      contador++;
    }
  }
  return contador;
}
console.log(`El número de vocales en la cadena es: ${contarVocales(myString)}`);
//otra forma de hacerlo con expresiones regulares
function contarVocales2(myString) {
  const vocales = myString.match(/[aeiouáéíóúAEIOUÁÉÍÓÚ]/g);
  return vocales ? vocales.length : 0;
}
console.log(
  `El número de vocales en la cadena es: ${contarVocales2(
    myString
  )} usando expresiones regulares`
);
// funcion que reciba un array de estrings y retrone un nuevo array con las strings en mayusculas
let myArray2 = ["hola", "mundo", "esto", "es", "VeroTheCoder"];
function convertirAMayusculas(myArray2) {
  let nuevoArray = [];
  for (let i = 0; i < myArray2.length; i++) {
    nuevoArray.push(myArray2[i].toUpperCase());
  }
  return nuevoArray;
}
console.log(
  `El nuevo array con las strings en mayúsculas es: ${convertirAMayusculas(
    myArray2
  )}`
);
// otra forma de hacerlo con map
function convertirAMayusculas2(myArray2) {
  return myArray2.map((str) => str.toUpperCase());
}
console.log(
  `El nuevo array con las strings en mayúsculas es: ${convertirAMayusculas2(
    myArray2
  )}`
);
// funcion que reciba un numero y devuelva si es primo o no
let num = 7;
function esPrimo(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(`El número ${num} es primo: ${esPrimo(num)}`);
// otra forma de hacerlo con una función recursiva
function esPrimoRecursivo(num, divisor = 2) {
  if (num <= 1) return false;
  if (divisor > Math.sqrt(num)) return true;
  if (num % divisor === 0) return false;
  return esPrimoRecursivo(num, divisor + 1);
}
console.log(
  `El número ${num} es primo (usando recursión): ${esPrimoRecursivo(num)}`
);
// funcion que reciba dos arrays y retrone un nuevo array con los elementos que están en ambos arrays
let array1 = [1, 2, 3, 4, 5];
let array2 = [4, 5, 6, 7, 8];
function interseccionArrays(array1, array2) {
  let interseccion = [];
  for (let i = 0; i < array1.length; i++) {
    if (array2.includes(array1[i])) {
      interseccion.push(array1[i]);
    }
  }
  return interseccion;
}
console.log(
  `La intersección de los arrays es: ${interseccionArrays(array1, array2)}`
);
// otra forma de hacerlo con filter
function interseccionArrays2(array1, array2) {
  return array1.filter((element) => array2.includes(element));
}
console.log(
  `La intersección de los arrays es: ${interseccionArrays2(array1, array2)}`
);
// funcion que reciba un array de numeros y devuelva la suma de todos los numeros pares
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function sumaPares(numeros) {
  let suma = 0;
  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      suma += numeros[i];
    }
  }
  return suma;
}
console.log(`La suma de los números pares es: ${sumaPares(numeros)}`);

// funcion que reciba un array de numeros y devuelva un nuevo array con los numeros al cuadrado
let numeroVero = [1, 2, 3, 4, 5];
function cuadradosArray(numeroVero) {
  let cuadrados = [];
  for (let i = 0; i < numeroVero.length; i++) {
    cuadrados.push(numeroVero[i] ** 2);
  }
  return cuadrados;
}
console.log(
  `El nuevo array con los números al cuadrado es: ${cuadradosArray(numeroVero)}`
);
// otra forma de hacerlo con map
let myMap = new Map([
  ["1", "2"],
  ["5", 23],
]);
function cuadradosArray2(myMap) {
  return Array.from(myMap.values()).map((num) => num ** 2);
}
console.log(
  `El nuevo array con los números al cuadrado es: ${cuadradosArray2(myMap)}`
);
//funcion que reciba una cadena de texto y devuelva la mismas cadena pero con las palabras en orden inverso
let cadenaTexto = "¡Hola, Vero! Vamos a invertir las palabras de esta cadena!";
function invertirPalabras(cadenaTexto) {
  let palabras = cadenaTexto.split(" ");
  let palabrasInvertidas = palabras.reverse();
  return palabrasInvertidas.join(" ");
}
console.log(
  `La cadena con las palabras en orden inverso es: ${invertirPalabras(
    cadenaTexto
  )}`
);

//funcion que calcule el factorial de un numero
let numeroFactorial = 5;
function factorial(numeroFactorial) {
  if (numeroFactorial === 0 || numeroFactorial === 1) {
    return 1;
  }
  let resultado = 1;
  for (let i = 2; i <= numeroFactorial; i++) {
    resultado *= i;
  }
  return resultado;
}
console.log(
  `El factorial de ${numeroFactorial} es: ${factorial(numeroFactorial)}`
);
// otra forma de hacerlo con recursión
function factorialRecursivo(numeroFactorial) {
  if (numeroFactorial === 0 || numeroFactorial === 1) {
    return 1;
  }
  return numeroFactorial * factorialRecursivo(numeroFactorial - 1);
}
console.log(
  `El factorial de ${numeroFactorial} es (usando recursión): ${factorialRecursivo(
    numeroFactorial
  )}`
);
