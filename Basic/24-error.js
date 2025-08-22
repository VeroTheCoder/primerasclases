/* tbn se les llama excepciones
Es un evento anómalo y debemos evitar que el programa se detenga  */
let myObject; // produce una excepción porque no está definido
/* console.log(myObject.alias);
Deberia estar expresado como
let myObject = {}; y luego console.log(myObject.alias);
para que no produzca error
CAPTURA DE EXCEPCIONES
try-catch es una estructura de control que permite manejar errores
ejecutando un bloque de código al momento que se produce un error*/
try {
  console.log(myObject.email); // email no esta definido deberia dar error
  console.log("Finaliza la ejecución sin errores");
} catch (error) {
  // este es el bloque que se ejecuta si hay un error
  console.log("Se ha producido un error en el objeto"); //si se produce un error
} finally {
  //este es el bloque que se ejecuta si hay un error
  console.log(
    "este mensaje se muestra sí o sí con finally al final de try - catch"
  );
}

//LANZAR ERRORES
//throw new Error("Se ha producido un error"); es una instrucción que permite lanzar un error personalizado
function sumIntegers(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Esta operación sólo suma nros");
  }
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error("Esta operación sólo suma números enteros");
  }
  if (a == 0 || b == 0) {
    throw new SumZeroIntegerError("Se está intentando sumar cero", a, b);
  }
  return a + b;
}
// throw new Error("se ha producido un error que decidí lanzar");
try {
  console.log(sumIntegers(5, 10));
  console.log(sumIntegers("5", 10));
  console.log(sumIntegers(5, "10"));
  console.log(sumIntegers("5", "10"));
} catch (error) {
  console.log("Se ha producido un error en //lanzar errores:", error.message);
}
//capturar varios tipos de errores
try {
  console.log(sumIntegers("5", 10));
} catch (error) {
  if (error instanceof TypeError) {
    console.log(
      "Se ha producido un error de varios tipos de errores:",
      error.message
    );
  } else if (error instanceof Error) {
    console.log(
      "Se ha producido el segundo error de varios tipos de errores",
      error.message
    );
  }
}

//crear excepciones personalizadas
class SumZeroIntegerError extends Error {
  constructor(message, a, b) {
    super(message);
    this.a = a;
    this.b = b;
  }
  printNumbers() {
    console.log(this.a, " + ", this.b);
  }
}
try {
  console.log(sumIntegers(0, 10));
} catch (error) {
  console.log("Se ha producido un error personalizado:", error.message);
}
