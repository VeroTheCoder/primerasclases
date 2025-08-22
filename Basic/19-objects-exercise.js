// crear un objeto con 3 propiedades
let person = {
  name: "Vero",
  age: 23,
  Alias: "VeroTheRipper",
};
// aceder a la propiedad por punto
console.log(person.name);
// acceder a la propiedad por corchetes
console.log(person["age"]);
//añadir una nueva propiedad
person.games = ["Cod", "GTA"];
console.log(person.games);
//eliminar una propiedad
delete person.Alias;
console.log(person.Alias); // undefined (la propiedad ha sido eliminada)
//agregar una funcion a person
(person.walk = function () {
  console.log(`${this.name} está caminando.`);
}),
  person.walk(); // "Vero está caminando."

// iterar las propiedades del objeto
for (let key in person) {
  console.log(key + ": " + person[key]);
}
// crear un objeto anidado
let person2 = {
  name: "Vero",
  age: 23,
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
  jobAdress: {
    street: "Calle Falsa 123",
    city: "Springfield",
    country: "USA",
  },
  exp: {
    title: "Mining Engineer",
    company: "Company Name",
    years: 3,
    work: function () {
      console.log(`${this.title} en ${this.company}`);
    },
  },
};

// acceder a funcion anidada work
console.log(person2.exp.work); // [Function: work]
person2.exp.work(); // "Mining Engineer en Company Name"
//
person2.nuevaFx = function () {
  console.log("Esta es una nueva función.");
};
console.log(person2.nuevaFx); // [Function: nuevaFx]
person2.nuevaFx(); // "Esta es una nueva función."

//acceder y mostrar propiedades anidadas

console.log(person2.jobAdress.city); // "Springfield"
console.log(person2.jobAdress.country); // "USA"
console.log(person2.jobAdress.street); // "Calle Falsa 123"
console.log(person2.exp.title); // "Mining Engineer"
console.log(person2.exp.company); // "Company Name"
console.log(person2.exp.years); // 3
console.log(person2.exp.work); // [Function: work]
person2.exp.work(); // "Mining Engineer en Company Name"

//comprobar si person y person2 son iguales
console.log(person);
console.log(person2);
console.log(person === person2); // false (son objetos diferentes)
console.log(JSON.stringify(person) === JSON.stringify(person2)); // false (los objetos tienen diferentes propiedades)

//COMPRUEBA SI DOS PROPIEDADES DIFERENTES SON IGUALES
console.log(person.name === person2.name); // true (los nombres son iguales)
console.log(person.age === person2.age); // true (las edades son iguales)
console.log(person.Alias === person2.Alias); // false (los alias son diferentes)
