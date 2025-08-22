//set
// declaracion
let mySet = new Set();
console.log(mySet); // Set(0) {}

//inicializaciòn
mySet = new Set([11, 12, 13, 14, "vero", true]);
console.log(mySet);

//metodos comunes de set
// add y delete
mySet.add("website"); //
console.log(mySet);
mySet.delete("website");
console.log(mySet); // Set(5) {11, 12, 13, 14, "vero", true, "website"}

console.log(mySet.delete(11));

if (mySet.delete(4)) {
} else {
}
console.log(mySet); // Set(5) {12, 13, 14, "vero", true, "website"}

//has
console.log(mySet.has("vero"));
console.log(mySet.has(true));

//size
console.log(mySet.size); // 5

//convertir un set  a array
let myArray = Array.from(mySet);
console.log(myArray); // [12, 13, 14, "vero", true

myset = new Set(myArray);
console.log(myset); // Set(5) {12, 13, 14,

//no admite duplicados
myset.add("vero");
console.log(myset); // Set(6) {12, 13, 14,
