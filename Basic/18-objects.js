//objects
// sintaxis
let person = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheGreat",
};
// acceso a propiedades

//notación de punto
console.log(person.name); // "Veronica"
console.log(person.Alias); // "VeroTheGreat"

//Notación de corchetes
console.log(person["name"]); // "Veronica"
console.log(person["Alias"]); // "VeroTheGreat"

//modificar datos

person.name = "Vero";
console.log(typeof person.age);
console.log(person.name); // "Vero"

person.age = "24";
console.log(typeof person.age); // "24"
//eliminar propiedades
delete person.Alias;
console.log(person.Alias); // undefined
// añadir propiedades
person.email = "vero@example.com";
console.log(person.email); // "vero@example.com"

person["age"] = 27; // Añade una propiedad con la clave "age"
console.log(person["age"]); // 24

//metodos comunes de objetos
let person2 = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
};
person2.walk(); // "Veronica está caminando."

//anidacion de objetos
let person3 = {
  name: "Veronica",
  age: 27,
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
  address: {
    street: "Calle Falsa 123",
    city: "Springfield",
    country: "USA",
  },
  job: {
    title: "Mining Engineer",
    company: "...",
    years: 3,
    work: function () {
      console.log(`${this.title} en ${this.company}`);
    },
  },
};
console.log(person3.address.city); // "Springfield"
console.log(person3.job);
person3.job.work(); // "Mining Engineer en ..."
//igualdad de objetos // los objetos se comparan por referencia en memoria no por valor
let person4 = {
  name: "Vero",
  age: 27,
  email: "vero@example.com",
};
console.log(person);
console.log(person4);
console.log(person === person4); // false (son objetos diferentes)
console.log(JSON.stringify(person) === JSON.stringify(person4)); // false (los objetos tienen diferentes propiedades)

console.log(person.name === person4.name); // true (los nombres son iguales)
console.log(person.age === person4.age); // true (las edades son iguales)
console.log(person.email === person4.email);
// true (los emails son iguales)

//iteración de objetos
//for (let value of person4) {
//  console.log(value); // TypeError: person4 is not iterable
//};
for (let key in person4) {
  console.log(key + ": " + person4[key]);
}
//funciones como objetos no es buena práctica, pero se puede hacer
// se recomienda usar clases o funciones constructoras para crear objetos con métodos
//funciones constructoras
// se usa la palabra clave "function" para declarar una función constructora
// se usa la palabra clave "this" para referirse al objeto que se está creando
// se usa la palabra clave "new" para crear una instancia de la función constructora
//function Person(name, age) {
// this.name = name;
//this.age = age;
//this.walk = function () {
// console.log(`${this.name} está caminando.`);
// };
//}
