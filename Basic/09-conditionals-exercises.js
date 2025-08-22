//imprime por consoloda tu nombre si una variable toma su valor
let miNombre = "Vero";

if (miNombre === "Vero") {
  console.log("el nombre es Vero");
}
//
let usuario = "Vero";
let password = "12345";
if (usuario === "Vero" && password === "12345") {
  console.log("credenciales correctas");
}
//verificar un numero
let numero = 10;
if (numero > 0) {
  console.log("el número es positivo");
} else if (numero < 0) {
  console.log("el número es negativo");
} else {
  console.log("el número es cero");
}
// verificar habilitado para sufragar
let edad = 18;
if (edad >= 18) {
  console.log("puedes sufragar");
} else {
  console.log("no puedes sufragar");
}
const mensaje = edad >= 18 ? "eres adulto" : "eres menor de edad";
console.log(mensaje);
// estacion del año segun el mes
let mes = 6;
if (mes < 7) {
  console.log("verano");
} else if (mes >= 7 && mes <= 12) {
  console.log("invierno");
} else {
  console.log("mes no válido");
}
//demostrar el numero de dìas en un mes
if (mes === 6) {
  console.log("Junio tiene 30 días");
} else if (mes != 6) {
  console.log("sin datos");
} else {
  console.log("Mes no válido");
}
// mensaje de saludo segun idioma
let idioma = "español";
switch (idioma) {
  case "español":
    console.log("¡Hola!");
    break;
  case "italiano":
    console.log("Ciao!");
    break;
}

// usar switch para verificar la estacion del año dependiendo del mes
switch (mes) {
  case 1: // Enero
  case 2: // Febrero
  case 3: // Marzo
    console.log("Es verano");
    break;
  case 4: // Abril
  case 5: // Mayo
  case 6: // Junio
    console.log("Es otoño");
    break;
  case 7: // Julio
  case 8: // Agosto
  case 9: // Septiembre
    console.log("Es invierno");
    break;
  case 10: // Octubre
  case 11: // Noviembre
  case 12: // Diciembre
    console.log("Es primavera");
    break;
}
//usar switch para verificar la cantidad de días en un mes
switch (mes) {
  case 1: // Enero
    console.log("31 días");
    break;
  case 2: // FEB
    console.log("28 días");
    break;
  case 3: // Marzo
    console.log("31 días");
    break;
  case 4: // abril
    console.log("30 días");
    break;
  case 5: // Mayo
    console.log("31 días");
    break;
  case 6: // Junio
    console.log("30 días");
    break;

  case 7: // Julio
    console.log("31 días");
    break;
  case 8: // Agosto
    console.log("31 días");
    break;
  case 9: // Octubre
    console.log("30 días");
    break;
  case 10: // Noviembre
    console.log("31 días");
    break;
  case 11: // noviembre
    console.log("30 días");
    break;
  case 12: // Diciembre
    console.log("31 días");
    break;
}
