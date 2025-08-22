//Strings
let myName = "Vero";
let greetings = "¡Hola, " + myName + "!"; // Concatenación
console.log(greetings); // "¡Hola, Vero!"
console.log(typeof greetings); // "string"

//longitud de la cadena
console.log(greetings.length); // 13

//acceso a caracteres individuales
console.log(greetings[3]);

//metodos comunes de cadenas
console.log(greetings.toUpperCase()); // "¡HOLA, VERO!"
console.log(greetings.toLowerCase()); // "¡hola, vero!"
console.log(greetings.indexOf("Vero")); // true
console.log(greetings.includes("Vero")); // comprueba si la cadena contiene "Vero"
console.log(greetings.slice(0, 5)); // "¡Hola"
console.log(greetings.replace("Vero", "Verónica"));

//template literals (plantillas literales)
let age = 32;
let myemail = "vero@example.com";
let message = `¡Hola, ${myName}! Tienes ${age} años. Tu email es ${myemail}.`;
console.log(message);
