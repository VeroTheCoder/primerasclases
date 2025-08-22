/*el modulo divide mi código en partes más pequeñas y manejables.
esto permite que el código sea más fácil de entender, mantener y reutilizar.
un modulo puede exportar variables, funciones, clases u objetos para que puedan ser utilizados en otros archivos.
*/
// EXPORTACION DE MODULOS
//1 EXPORTAR f(x)`s
export function add(a, b) {
  return a + b;
}
console.log(add(5, 10)); // Llamada a la función add para sumar 5 y 10
