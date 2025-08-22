//simple function declaration
function myFunc() {
  console.log("Hola, soy una función");
}

myFunc();

for (let i = 0; i < 5; i++) {
  myFunc();
}
// Función con parámetros
function myFuncWithParams(name) {
  console.log(`Hola, ${name}!`);
}
// funciones anonimas
const myFunction = function (name) {
  console.log(`Hola, ${name}!`);
};
const myFunc2 = function (name) {
  console.log(`Hola, ${name}!`);
};
myFunc2("Vero en funcion anónima");
// Función flecha
const myFunc3 = (name) => {
  console.log(`Hola, ${name}!`);
};
myFunc3("Vero en función flecha");

const myFunc4 = (name) => console.log(`Hola, ${name}!`);
myFunc4("Vero en función flecha simplificada");

// PARAMETROS

function sum(a = 0, b = 0) {
  console.log(a + b);
}
sum(5, 10);

//retorno de valores
function mult(a, b) {
  return a * b;
}
console.log(mult(5, 10));
// funciones anidadas
function extern() {
  console.log("Hola, soy una función externa");
  // Función interna
  function intern() {
    console.log("Hola, soy una función interna");
  }
  intern();
}
extern();
// fuera del scope intern(); // Esto causará un error porque intern() no está definida en el ámbito globa

//funciones de orden superior - son fx que reciben otras funciones como argumentos o devuelven funciones como resultado
function ApplyFunction(func, param) {
  func(param);
  ApplyFunction(myFunc4, "Vero en función de orden superior");
}
//for each
myArray = [1, 2, 3, 4, 5];
mySet = new Set([11, 12, 13, 14, "vero", true]);
myMap = new Map([
  ["name", "Vero"],
  ["age", 23],
  ["isStudent", true],
  ["courses", ["Math", "Science"]],
]);
myArray.forEach(function (value) {
  console.log(`Elemento: ${value}`);
});
// forEach con función flecha
myArray.forEach((value) => {
  console.log(`Elemento: ${value}`);
});
mySet.forEach((value) => {
  console.log(`Elemento: ${value}`);
});
