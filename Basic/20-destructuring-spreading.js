myArray = [1, 2, 3, 4, 5];
let person = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
};
myValue = myArray[1]; // 2
console.log(myValue); // 2
// desestructuracion
//sintaxis arrays // el orden importa
let [myValue0, myValue1, myValue2, myValue3, myValue4, myValue5] = myArray;
console.log(myValue0); // 1
console.log(myValue1); // 2
console.log(myValue2); // 3
console.log(myValue3); // 4
console.log(myValue4); // 5
console.log(myValue5); // undefined (no existe el índice 5)
//sintaxis con arrays con valores por defecto
let [myValue6 = 0, myValue7 = 0, myValue8 = 0] = myArray;
console.log(myValue6); // 1
console.log(myValue7); // 2
console.log(myValue8); // 3
//sintaxis con arrays con valores por defecto y sin valores
let [myValue9 = 0, myValue10 = 0, myValue11 = 0, myValue12 = 0] = [];
console.log(myValue9); // 0
console.log(myValue10); // 0
//ignorar elementos del array
let [myValue13, , myValue14] = myArray;
console.log(myValue13); // 1
console.log(myValue14); // 3

//sintaxis objetos
let { name, age, Alias } = person;
console.log(name); // "Veronica"
console.log(age); // 23
console.log(Alias); // "VeroTheCoder"

//sintaxis con objetos con valores predeterminados // el orden no importa
let {
  name: myName = "Default",
  age: myAge = 0,
  Alias: myAlias = "DefaultAlias",
} = person;
console.log(myName); // "Veronica"
console.log(myAge); // 23
console.log(myAlias); // "VeroTheCoder"

//objetos anidados
let person2 = {
  name: "Veronica",
  age: 23,
  Alias: "VeroTheCoder",
  walk: function () {
    console.log(`la persona ${this.name} está caminando.`);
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

//spreading //sirve para copiar o combinar arrays y objetos // copia
let myArray2 = [...myArray, 6, 7, 8];
let myArray3 = [...myArray, ...myArray2];
console.log(myArray2); // [1, 2, 3, 4,
console.log(myArray3); // [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8]

//combinacion de arrays
let myArray4 = [...myArray2, ...myArray3];
console.log(myArray4); // [1, 2, 3, 4,

//sintaxis con objetos
let person3 = { ...person, email: "veronica@example.com" }; // copia y agrega una nueva propiedad
console.log(person3); // { name: 'Veronica', age: 23, Alias
