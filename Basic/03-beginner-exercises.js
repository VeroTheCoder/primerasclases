// escribe un comnetario en una línea - este es un comeentario de una línea
/* escribe un comentario en varias líneas
este es un comentario
de varias líneas
*/
//variable de tipo de datos primitivos ejercicios
let nombre = 27;
let numero = "cadena de texto"; // número Number
let booleano = "mas texto"; // booleano Boolean verdadero o falso
let indefinido = "definido como texto"; // undefined
let nulo = null; // null en la consola se muestra como undefined
let simbolo = Symbol("otro símbolo unico"); // Symbol
let bigint = BigInt(123456789012345678911); // BigInt un número entero grande sobre 64 bits
//imprimir por consola los datos
console.log(nombre); // "Esto es una cadena de texto String"
console.log(numero); // 42
console.log(booleano); // true
console.log(indefinido); // undefined
console.log(nulo); // null
console.log(simbolo); // Symbol(un símbolo unico)
console.log(bigint); // 12345678901234567890n
// mostramos los tipos de datos
console.log(typeof nombre); // "string"
console.log(typeof numero); // "number"
console.log(typeof booleano); // "boolean"
console.log(typeof indefinido); // "undefined"
console.log(typeof nulo); // "object" (esto es un comportamiento peculiar de JavaScript)
console.log(typeof simbolo); // "symbol"
console.log(typeof bigint); // "bigint"
// hasta aqui funciona bien
