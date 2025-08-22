// operadores aritméticos suma, resta, multiplicación, división y módulo
let a = 5;
let b = 10;
console.log(a * b); // Multiplicación
console.log(b / a); // División
console.log(b % a); // Módulo (resto de la división)
console.log(a + b); // Suma
console.log(b - a); // Resta
console.log(a ** b); // Exponenciación (a elevado a la potencia de b)

console.log(a++); // Incremento (postfijo)
console.log(++a); // Incremento (prefijo)
console.log(b--); // Decremento (postfijo)
console.log(--b); // Decremento (prefijo)

//operadores de asignación
let myVariable = 2;
console.log(myVariable);
myVariable += 2; // Suma y asignación
console.log(myVariable); // 4

// Operadores de comparación
console.log(a > b); // Mayor que
console.log(a < b); // Menor que
console.log(a <= b); // Menor o igual que
console.log(a >= b); // Mayor o igual que
console.log(a == a);
console.log(a === a);
console.log(a == b); // Igualdad (valor)
console.log(a === b); // Igualdad estricta (valor y tipo
console.log(a != 6); //  Desigualdad (valor)
console.log(a !== 6); // Desigualdad estricta (valor y tipo)
// hay valores que son falsy y truthy
console.log(0 == false); // 0 es falsy
console.log(1 == true); // 1 es truthy
console.log(null == undefined); // null y undefined son iguales en valor
console.log(null === undefined); // pero no en tipo
console.log("5" == 5); // "5" es igual a 5 en valor
console.log("5" === 5); // pero no en tipo, ya que uno es string y el otro es number
console.log("5" != 5); // "5" es diferente a 5 en valor
console.log("5" !== 5); // "5" es diferente a 5 en valor y tipo
// Operadores lógicos
// AND lógico con &&
console.log(7 < 10 && 15 < 20); // Verdadero si ambas condiciones son verdaderas
console.log(7 < 10 && 15 > 20); // Falso si alguna condición es falsa
// OR lógico con ||
console.log(7 < 10 || 15 < 20); // Verdadero si al menos una condición es verdadera
console.log(7 > 10 || 15 < 20); // Falso si ambas condiciones son falsas
// NOT lógico con !
console.log(!(7 < 10)); // Verdadero si la condición es falsa
console.log(!(7 > 10)); // Falso si la condición es verdadera

// Operadores de cadena
const isRaining = false;

isRaining
  ? console.log("Lleva paraguas")
  : console.log("No es necesario llevar paraguas");
