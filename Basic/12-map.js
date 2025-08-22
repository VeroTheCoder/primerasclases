//map
// declaracion
let myMap = new Map();
console.log(myMap); // Map(0) {}
// inicializaciòn
myMap = new Map([
  ["name", "Vero"],
  ["apellido", "Glez"],
  ["mail", "correo@ejemplo.com"],
]);
console.log(myMap);
// metodos comunes de map
// set
myMap.set("website", "https://veronica.com");
myMap.set("name", "Veronica"); // Actualiza el valor de la clave "name"
console.log(myMap); // Map(4) {1 => "Vero", "apellido
//get
console.log(myMap.get("name")); // "Veronica"

// has
console.log(myMap.has("ape")); // true

// delete
myMap.delete("website");
console.log(myMap);
// Map(3) {1 => "Vero", "apellido
//clear
myMap.clear();
console.log(myMap); // Map(0) {}

// keys
myMap = new Map([
  ["name", "Veronica"],
  ["apellido", "Glez"],
  ["mail", "correo@ejemplo.com"],
]);
console.log(myMap.keys()); // MapIterator { "name", "apellido", "mail" }

// values
console.log(myMap.values()); // MapIterator { "Veronica", "Glez", "correo@ejemplo.com" }

// entries
console.log(myMap.entries()); // MapIterator { ["name", "Veronica"], ["apellido", "Glez"], ["mail", "correo@ejemplo.com"] }
// size
console.log(myMap.size); // 3
