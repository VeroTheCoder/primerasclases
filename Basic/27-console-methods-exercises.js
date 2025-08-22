// console methods exercises
//1 crea una funcion que utilice console.error
function mostrarErrorPersonalizado() {
  //estamos creando la fx que contiene el error
  console.error(
    " 1 Este es un mensaje de error con error personalizado",
    new Error(" 1 error personalizado dentro de mi f(x)")
  );
}
mostrarErrorPersonalizado(); //está llamando a la función para verla en consola

//2 crear una fx que utilice console.warn
function mostrarAdvertencia() {
  console.warn("2 Este es un mensaje de advertencia");
}
mostrarAdvertencia(); //está llamando a la función para verla en consola

//3 fx que utilice console.info
function mostrarInformacion() {
  console.info("3 Este es un mensaje de información adicional");
}
mostrarInformacion(); //está llamando a la función para verla en consola

//4 fx que utilice table
console.log("4 Estamos organizando los mensajes en la consola como una tabla");
function mostrarTabla() {
  console.table([
    { nickname: "VeroTheRipper", talla: "M" },
    { nickname: "Angelito", talla: "L" },
  ]);
}
mostrarTabla();

//5 fx que utilice console.group y console.groupEnd
console.log("5 Vamos a agrupar mensajes en la consola");
function agruparMensajes() {
  console.group("Jugador");
  console.log("Nombre: VeroTheRipper");
  console.log("Talla: 3");
  console.groupEnd(); // Finaliza el grupo de mensajes
}
agruparMensajes(); //está llamando a la función para verla en consola

//6 time
console.log("6 Vamos a medir el tiempo de ejecución de un bloque de código");

console.time("Tiempo de ejecución"); // Inicia un temporizador

agruparMensajes(); // Llamando a la función para ver el tiempo de ejecución
console.log(
  "el tiempo medido que se muestra a continuación incluye la fx agruparMensajes y este console.log"
);
console.timeEnd("Tiempo de ejecución");
// 7 validar con assert si un valor es positivo
console.log(
  "7 Vamos a verificar una condición con assert, si no se cumple, se muestra un mensaje de error"
);
function verificarCondicion() {
  let numerito = -5;
  console.assert(
    numerito >= 0,
    "Ojo, oreja, esternón: El número debe ser positivo"
  );
}
verificarCondicion(); //está llamando a la función para verla en consola

// 8 Utilizar console.count
console.log(
  "8 Vamos a contar el número de veces que se ha llamado a un mensaje"
);
function contarClicks() {
  console.count("Contador de clicks");
  console.count("Contador de clics");
  console.count("Contador de clicks");
}
//9 trace
console.log("vamos a usar trace para ver el trazado de la pila");
function fxA() {
  fxB();
}
function fxB() {
  console.trace();
}
fxA(); // Llamando a la función para ver el trazado de la pila
// 10 clear
console.log(
  "10 console.clear() limpia la consola, no veremos este mensaje ni nada anterior a clear"
);
console.clear(); // Limpia la consola

console.log(
  "No se muestra nada anterior a este mensaje porque se limpió la consola con console.clear();"
);
