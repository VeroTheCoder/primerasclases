// concatenar dos cademas de texto
let nombre = "Vero";
let apellido = "Gonzalez";
let nombreYapellido = `¡Hola, ${nombre} ${apellido}!`;
console.log(nombreYapellido); // "¡Hola, Vero Gonzalez!"

// o puede ser
let saludar = "¡Hola, " + nombre + " " + apellido + "!";
let largosaludar = saludar.length;
let largo = nombreYapellido.length;
let primerCaracter = nombreYapellido[0];
let ultimoCaracter = nombreYapellido[nombreYapellido.length - 1];
console.log(`El primer caracter es: ${primerCaracter}`);
console.log(`El último caracter es: ${ultimoCaracter}`);

console.log(nombreYapellido.toUpperCase()); // "¡HOLA, VERO GONZÁLEZ!"
console.log(nombreYapellido.toLowerCase()); // "¡hola, vero gonzález!"

let x = `cadena de texto
con saltos de línea`;
console.log(x); // "cadena de texto\ncon saltos de línea"

//interporlar una variable en una string
let edad = 30;
let mensaje = `¡Hola, ${nombre}! Tienes ${edad} años.`;

// reeemplazar espacios en blanco por -
let textoConEspacios = nombreYapellido;
let textoSinEspacios = textoConEspacios.replace(/ /g, "-");
console.log(textoSinEspacios); // "¡Hola,-Vero-González!"

// comprobar si una cadena contiene una subcadena
let contieneVero = nombreYapellido.includes("Vero");
console.log(contieneVero); // true

//comprobar si nombreYapellido es igual a saludar
let sonIguales = nombreYapellido === saludar;
console.log(sonIguales); // true

let largosiguales = nombreYapellido.length === saludar.length;
console.log(largosiguales); // true
