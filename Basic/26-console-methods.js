//CONSOLE TIENE VARIOS MÉTODOS PARA MOSTRAR MENSAJES EN LA CONSOLA
console.log("Este es un mensaje de log"); // Muestra un mensaje en la consola
//1 Muestra un mensaje de error en la consola
console.error("1 Este es un mensaje de error");
console.error(
  "Este es un mensaje de error con error personalizado",
  new Error("error personalizado")
);
// 2 advertencia
console.warn("2 Este es un mensaje de advertencia");
// mensaje de información adicional
console.info("Este es un mensaje de información adicional");
// 3 organizar como tabla los mensajes en la consola
console.log("3 Estamos organizando los mensajes en la consola como una tabla");
console.table([
  { nickname: "VeroTheRipper", talla: "M" }, // el nickname y talla son las propiedades de los objetos
  // y se muestran en los títulos de las columnas
  { nickname: "Angelito", talla: "L" },
]);

// 4 Muestra un mensaje de grupo en la consola (se forma con group y groupEnd)
console.log("4 Vamos a agrupar mensajes en la consola");
console.group("Jugador");
console.log("Nombre: VeroTheRipper");
console.log("Talla: 3");
console.groupEnd(); // Finaliza el grupo de mensajes

//5 Muestra un mensaje de grupo colapsado en la consola
console.log("5 Vamos a agrupar mensajes en la consola de forma colapsada");
console.groupCollapsed("Grupo colapsado");
console.log("Mensaje dentro del grupo colapsado");
console.log("Otro mensaje dentro del grupo colapsado");
console.groupEnd(); // Finaliza el grupo colapsado

//6 Muestra un mensaje de tiempo en la consola
console.log("6 Vamos a medir el tiempo de ejecución de un bloque de código");
// 7 Inicia un temporizador con un nombre específico
console.log("7 estamos probando el temporizador");
console.time("Tiempo de ejecución"); // Inicia un temporizador
console.log("Este es un mensaje que se ejecuta durante el tiempo de ejecución");
for (let i = 0; i < 1000000; i++) {}
console.timeEnd("Tiempo de ejecución"); /* Finaliza el temporizador y 
muestra el tiempo transcurrido el texto de time y timeEnd deben ser iguales*/

//8 assert: Verifica una condición y muestra un mensaje si la condición es falsa
console.log("8 Vamos a verificar una condición con assert");
let nickname = "VeroTheRiper";
console.assert(
  nickname === "VeroTheRipper",
  "El apodo del jugador no coincide con el esperado"
);
let edad = 17;
console.assert(edad === 18, "Para jugar debes ser mayor de edad");

//9 count: Cuenta el número de veces que se ha llamado a un mensaje específico
console.log(
  "9 Vamos a contar el número de veces que se ha llamado a un mensaje"
);
console.count("Contador de mensajes");
console.count("Contador de mensajes");
console.count("Contador de mensajes");
console.countReset("Contador de mensajes"); // Resetea el contador
console.count("Contador de mensajes"); // Vuelve a contar desde cero
console.countReset("Contador de mensajes"); // Resetea el contador nuevamente
//10 clear: Limpia la consola
console.log("10 console.clear() limpia la consola");
//console.clear(); // Limpia la consola

// 11 trace: Muestra la traza de la pila de llamadas
console.log("11 Vamos a mostrar la traza de la pila de llamadas");
function funcionA() {
  funcionB();
}
function funcionB() {
  console.trace("Traza de la pila de llamadas");
}
funcionA(); // Llama a la función A, que a su vez llama a la función B
