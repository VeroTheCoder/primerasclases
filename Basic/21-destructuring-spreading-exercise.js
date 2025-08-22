// Usa destructuracion para extraer los dos primeros elementos de un array
let myArray = [1, 2, 3, 4, 5];
let [firstElement, secondElement] = myArray;
console.log("this is:", firstElement); // 1
console.log("this is:", secondElement); // 2
//destructuracion en un array y asignacion de valores por defecto
let [myValue1 = 0, myValue2 = 0, myValue3 = 0, myValue4 = 0, myValue5] =
  myArray;
console.log(myValue1); // 1
console.log(myValue2); // 2
console.log(myValue3); // 3
console.log(myValue4); // 4
console.log(myValue5); // 5
//objeto
let person = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
};
//extraer dos propiedades del objeto person
let { name, age } = person;
console.log(name); // "Veronica"
console.log(age); // 23

//extraer dos propiedades del objeto person y asignar valores por defecto
let { name: myName = "Default", age: myAge = 18 } = person;
console.log(myName); // "Veronica"
console.log(myAge); // 23

//extraer propiedades anidadas de un objeto
let person2 = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
  job: {
    zone: "center",
    city: "Anytown",
    work: function () {
      console.log(
        `la persona ${this.name} trabaja en ${this.city} en la zona ${this.zone}.`
      );
    },
  },
};
let {
  name: name4,
  job: { zone, city },
} = person2;
console.log(name4); // "Veronica"
console.log(zone); // "center"

//spreading para compbinar dos arrays en un nuevo array
let myArray2 = [6, 7, 8];
let combinedArray = [...myArray, ...myArray2];
console.log(combinedArray);

//spreading para copiar un array en otro nuevo
let copiedArray = [...myArray];
console.log(copiedArray); // [1, 2, 3, 4, 5]

//spreading para combinar dos objetos en un nuevo objeto
let person3 = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
  walk: function () {
    console.log(`${this.name} está caminando.`);
  },
};
let person4 = {
  email: "veronica@example.com",
  ...person3,
};
console.log(person4); // { name: 'Veronica', age: 23, Alias: 'VeroTheCoder', walk: [Function: walk], email: '

//copia de un objeto
let person5 = { ...person4 };
console.log("la copie es:", person5); // { name: 'Veronica', age: 23, Alias: 'VeroTheCoder', walk: [Function: walk], email: '

//combinar destructuring y spreading
let myArray3 = [9, 10, 11];
let [first, second, ...rest] = [...myArray, ...myArray2, ...myArray3]; //rest es un array que contiene el resto de los elementos
console.log(first); // 1
console.log(second); // 2
console.log(rest); // [3, 4, 5, 6, 7
