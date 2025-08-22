//loops
// for
for (let i = 0; i <= 5; i++) {
  console.log(`¡Hola, ${i} cliente!`);
}
const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log(`Número: ${numbers[i]}`);
}
//while
let j = 0;
while (j <= 5) {
  console.log(`¡Hola, ${j} cliente!`);
  j++;
}
//do while
i = 0;
do {
  console.log(`¡Hola, ${i} cliente!`);
  i++;
} while (i <= 5); //  Se ejecuta al menos una vez

// for of
let mySet = new Set([11, 12, 13, 14, "vero", true]);
let myArray = [1, 2, 3, 4, 5];
let myMap = new Map([
  ["name", "Vero"],
  ["age", 23],
  ["isStudent", true],
]);

let myString = "Hola, Vero! Esto es una string";

for (let valor of myArray) {
  console.log(valor);
}
for (let valor of mySet) {
  console.log(valor);
}
for (let valor of myMap) {
  console.log(valor);
}
for (let valor of myString) {
  console.log(valor);
}

// break y continue
for (let i = 0; i < 10; i++) {
  if (i == 5) {
    continue; // Salta el número 5
  } else if (i == 6) {
    break; // Termina el bucle cuando i es 6
  }
  console.log(`¡Hola, ${i} cliente!`);
}
