// array

// deckararlo
let myArray = []; // array vacío
let myArray2 = new Array(); // array vacío

console.log(myArray); // []
console.log(myArray2); // []

myArray = ["", "VERO", "APELLIDO", 23, true]; // array con valores

console.log(myArray); // ["", "VERO", "APELLIDO", 23, true]

myArray2 = new Array(3);
myArray2[0] = "";
myArray2[2] = "VERO";
myArray2[1] = "GLEZ";
console.log(myArray2); // [empty × 2, "VERO", "GLEZ"]

myArray = [];
myArray[2] = "vero";
myArray[1] = "gonzalez";
console.log(myArray);

//metodos comunes de arrays
myArray = [];
myArray.push("VERO"); // agrega un elemento al final del array
myArray.push("GONZALEZ");
console.log(myArray); // ["VERO", "GONZALEZ"]

console.log(myArray.pop()); // "GONZALEZ" (elimina y devuelve el último elemento del array)
//myArray.pop(); // elimina el último elemento del array
console.log(myArray);

//shift y unshift
console.log(myArray.shift()); // "VERO" (elimina y devuelve el primer elemento del array)
console.log(myArray); // [] (array vacío)

myArray.unshift("VERO", "GONZALEZ"); // agrega un elemento al principio del array
console.log(myArray); // ["VERO", "GONZALEZ"]

//length
console.log(myArray.length); // 2 (longitud del array)

//clear
myArray = []; // vacía el array
myArray.length = 0; // otra forma de vaciar el array
console.log(myArray); // []

//slice
myArray.push("37", "VERO", "GONZALEZ", "otro dato");
let myNewArray = myArray.slice(0, 2);
console.log(myArray);
console.log(myNewArray);

//splice
myArray.splice(1, 2); // elimina 2 elementos a partir del índice 1
console.log(myArray); // ["37", "otro dato"]
