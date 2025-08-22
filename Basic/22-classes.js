/* las clases son plantillas para crear objetos 
 las clases son una forma de crear objetos con propiedades y métodos
 se declaran con la palabra clave "class" y se pueden instanciar con la palabra clave "new"
 las clases pueden tener un constructor que se ejecuta al crear una nueva instancia
 las clases pueden heredar de otras clases usando la palabra clave "extends" */
class Person {
  constructor(name, age, alias) {
    this.name = name;
    this.age = age;
    this.alias = alias;
  }
}

//sintaxis
let person = new Person("Veronica", 23, "VeroTheCoder");
console.log(person.name); // "Veronica"
console.log(person);
console.log("este dato es", typeof person);

//sintaxis con valores por defecto
class DefaultPerson {
  constructor(name = "Default", age = 18, alias = "VeroTheCoder") {
    this.name = name;
    this.age = age;
    this.alias = alias;
  }
}
//darle un valor en concreto
let person3 = new DefaultPerson("Veronica", 23);
console.log(person3.name); // "Veronica"
console.log(person3.age); // 23

//acceder a las propiedades de la clase
console.log("el alias es", person3.alias);
console.log("el alias es", person3["alias"]); // "VeroTheCoder"

person3.alias = "VeroTheGreat"; // cambiar el alias
console.log("cambiaste el alias a ", person3.alias); // "VeroTheGreat"

// funciones dentro de clases
class PersonWithMethods {
  constructor(name, age, alias) {
    this.name = name;
    this.age = age;
    this.alias = alias;
  }

  walk() {
    console.log(`${this.name} está caminando.`);
  }
}
console.log(PersonWithMethods.prototype.walk); // [Function: walk]
let person4 = new PersonWithMethods("Veronica", 23, "VeroTheCoder");
person4.walk(); // "Veronica está caminando."

//propiedades privadas
class PrivatePerson {
  #name;
  #age;
  #alias;
  #bankAccount;
  constructor(name, age, alias, bankAccount) {
    this.#name = name;
    this.#age = age;
    this.#alias = alias;
    this.#bankAccount = bankAccount;
  }
}
let person5 = new PrivatePerson("Veronica", 23, "VeroTheCoder", 1000);
console.log(person5); // PrivatePerson { #name: 'Veronica', #age: 23, #alias: 'VeroTheCoder', #bankAccount: 1000 }

// get y set
console.log(
  "no se puede acceder a las propiedades privadas directamente. la manera correcta es a través de métodos públicos o getters y setters."
);

class GetSetPerson {
  #name;
  #age;
  #alias;
  #bankAccount;

  constructor(name, age, alias, bankAccount) {
    this.#name = name;
    this.#age = age;
    this.#alias = alias;
    this.#bankAccount = bankAccount;
  }
  get name() {
    return this.#name;
  }

  set bankAccount(newBankAccount) {
    this.#bankAccount = newBankAccount;
  }
}
person6 = new GetSetPerson("Veronica", 23, "VeroTheCoder", 1000);
console.log(person6);
console.log(person6.name); // "Veronica"
person6.bankAccount = 2000; // cambiar el bankAccount

//herencia de clases
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(`${this.name} hace un sonido.`);
  }
}
class Fish extends Animal {
  constructor(name, age) {
    super(name);
    this.age = age;
  }

  swim() {
    console.log(`el pez nada`);
  }
}

class Dog extends Animal {
  speak() {
    //esto sobre escribe la herencia de la clase animal
    console.log("guau");
  }

  run() {
    console.log("el perro corre");
  }
}

let myFish = new Fish("VeroFish", 10);
myFish.speak();
myFish.swim();

let myDog = new Dog("Perro");
myDog.run();
myDog.speak();

//metodos estaticos
class MathOperations {
  static sum(a, b) {
    return a + b;
  }
}
console.log(MathOperations.sum(5, 10));
