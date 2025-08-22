// crea una variable para cada tipo de operacion aritmetica y muestra su resultado por consola
let a = 5; // Variable para operaciones
let b = 3; // Variable para operaciones
let suma = a + b; // Suma
let resta = a - b; // Resta
let multiplicacion = a * b; // Multiplicación
let division = a / b; // División
let modulo = a % b; // Módulo (resto de la división)
let exponenciacion = a ** b; // Exponenciación (2 elevado a la potencia de 3)
// Muestra los resultados por consola
console.log("Suma:", suma);
console.log("Resta:", resta);
console.log("Multiplicación:", multiplicacion);
console.log("División:", division);
console.log("Módulo:", modulo);
console.log("Exponenciación:", exponenciacion); // Exponenciación: 8

// Crea una variable para cada tipo de operador de asignación que haga uso de las variables anteriores y muestra su resultado por consola
let asignacionSuma = a; // Asignación simple
console.log(asignacionSuma);
asignacionSuma += 2; // Suma y asignación
console.log(asignacionSuma); // 7
let asignacionDivision = division; // Asignación simple
console.log(asignacionDivision);
asignacionDivision /= 2; // División y asignación
console.log(asignacionDivision); // 2.5
let asignacionMultiplicacion = multiplicacion; // Asignación simple
console.log(asignacionMultiplicacion);
asignacionMultiplicacion *= 2; // Multiplicación y asignación
console.log(asignacionMultiplicacion); // 84
let asignacionResta = resta; // Asignación simple
console.log(asignacionResta);
asignacionResta -= 1; // Resta y asignación
console.log(asignacionResta); // 1

//imprime 5 comparaciones verdades con diferentes operadores de comparación
console.log(a >= a);
console.log(b != a);
console.log(a > b);
console.log(b <= a);
console.log(a != b);
// imprime 5 comparaciones falsas con diferentes operadores de comparación
console.log(a < b);
console.log(a === b);
console.log(a == b);
console.log(a <= b);
console.log(b >= a);

//operador logico AND
console.log(a > 0 && b < 10); // Verdadero
//operador logico OR
console.log(a < 0 || b > 10); // Falso
// combinar operadores lógicos and y or
console.log((a > 0 && b < 10) || (a < 0 && b > 10));
//añadir negacion a una condicion
console.log(!(a > b) || !(a < b));
// operador ternario
const esMayor =
  a > b ? console.log("a es mayor que b") : console.log("a no es mayor que b");
//combinar operadores lógicos, aritmeticos y ternarios
const resultado =
  (a > b && a < 10) || (b < 5 && a > 2)
    ? console.log(
        "a es mayor que b y menor que 10 o b es menor que 5 y a es mayor que 2"
      )
    : console.log("ninguna de las condiciones se cumple");
