//
let age = 19;

if (age == 18) {
  console.log("¡Hola. tienes 18 años!");
} else if (age < 18) {
  console.log("¡Hola. eres menor de edad!");
} else {
  console.log("¡Hola. eres mayor de edad!");
}
//operador ternario
const message = age >= 18 ? "Eres mayor de edad" : "Eres menor de edad";
console.log(message);
// switch
let day = 0;
let dayName;
switch (day) {
  case 0:
    dayName = "Lunes";
    break; // Es importante usar break para evitar que se ejecuten los siguientes casos
  case 1:
    dayName = "Martes";
    break; // Agregar break para evitar la caída a los siguientes caso
  case 2:
    dayName = "Miércoles";
    break; // Agregar break para evitar la caída a los siguientes caso
  case 3:
    dayName = "Jueves";
    break; // Agregar break para evitar la caída a los siguientes caso
  case 4:
    dayName = "Viernes";
    break; // Agregar break para evitar la caída a los siguientes caso
  case 5:
    dayName = "Sábado";
    break; // Agregar break para evitar la caída a los siguientes caso
  case 6:
    dayName = "Domingo";
    break; // Agregar break para evitar la caída a los siguientes caso
  default:
    dayName = "Día no válido"; // Manejo de caso por defecto
}
console.log(dayName); // "Lunes" si day es 0, "Martes" si day es 1, etc.
