// crear array que alacene 5 animales
let arrayAnimales = [
  { nombre: "Perro", edad: 5, raza: "Labrador" },
  { nombre: "Gato", edad: 3, raza: "Siames" },
  { nombre: "Conejo", edad: 2, raza: "Enano" },
  { nombre: "Tortuga", edad: 10, raza: "Galapagos" },
  { nombre: "Loro", edad: 4, raza: "Amazona" },
];
console.log(arrayAnimales);
//
arrayAnimales.shift(); // elimina el primer animal
arrayAnimales.push({ nombre: "Pez", edad: 1, raza: "Betta" }); // agrega un nuevo animal al final
console.log(arrayAnimales);

// eleminar el tercer animal del array
arrayAnimales.splice(2, 1); // elimina el tercer animal (índice 2)
console.log(arrayAnimales);

//crear un set con al menos 5 libros
let mySet = new Set();
console.log(mySet); // Set(0) {}
mySet.add("El Principito");
mySet.add("1984");
mySet.add("Fahrenheit 451");
mySet.add("Cien años de soledad");
mySet.add("Don Quijote de la Mancha");

console.log(mySet); // Set(5) { "El Principito", "1984", "Fahrenheit 451", "Cien años de soledad", "Don Quijote de la Mancha" }

// añadir dos libros más uno debe estar repetido
mySet.add("El Hobbit");
mySet.add("El Principito"); // este libro ya está repetido
console.log(mySet);

// eliminar un libro del set
mySet.delete("1984");
console.log(mySet); // Set(5) { "El Principito", "Fahrenheit

//crear un mapa que asocie el numero del mes a su nombre
let myMap = new Map([
  [1, "Enero"],
  [2, "Febrero"],
  [3, "Marzo"],
  [4, "Abril"],
  [5, "Mayo"],
  [6, "Junio"],
  [7, "Julio"],
  [8, "Agosto"],
  [9, "Septiembre"],
  [10, "Octubre"],
  [11, "Noviembre"],
  [12, "Diciembre"],
]);
console.log(myMap);

myMap.has(5); // true
console.log(myMap.get(5)); // "Mayo"
// añadir a myMap una clave con un array que almacene los meses de verano
myMap.set("verano", ["Junio", "Julio", "Agosto"]);
console.log(myMap.get("verano")); // ["Junio", "Julio", "Agosto"]

// transformar arrayAnimales a un set y almacelarlo en un map
let animalesSet = new Set(arrayAnimales.map((animal) => animal.nombre));
let animalesMap = new Map();
animalesSet.forEach((animal) => {
  animalesMap.set(animal, {
    edad: arrayAnimales.find((a) => a.nombre === animal).edad,
    raza: arrayAnimales.find((a) => a.nombre === animal).raza,
  });
});
console.log(animalesMap);
