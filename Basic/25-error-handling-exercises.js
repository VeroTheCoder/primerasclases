let myObject;
/* //captura una excepción utilizando try-catch
try {
  console.log(myObject.alias); //debiera ser error porque alias no está definido
} catch (error) {
  console.log("se ha producido un error:", error.message);
}
//captura una excepción utilizando try-catch y finally
try {
  console.log(myObject.email); //debiera ser error porque email no está definido
} catch (error) {
  console.log("se ha producido un error:", error.message);
} finally {
  console.log("Si el problema persiste, contacte a su asesor");
}
//lanzar una excepción genérica
function aguaCemento(agua, cemento) {
  if (!Number.isInteger(agua) || !Number.isInteger(cemento)) {
    // throw new Error("No se puede operar con estas propiedades");
  }
  return agua / cemento;
}
try {
  console.log(aguaCemento(5, 10));
  console.log(aguaCemento(10, 5));
  console.log(aguaCemento("2", 2));
} catch (error) {
  console.log("Se ha producido un error:", error.message);
}*/

//excepción personalizada
// clase de excepcion personalizada que hereda el error
class MieErrorPersonalizado extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name =
      "¡Ojo, oreja, esterón!: Error en los valores. Por favor considere:";
  }
}
//funcion que lanza el error personalizado
function verificarAguaCemento(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new MieErrorPersonalizado("Debe introducir sólo números");
  }
  if (a / b < 0) {
    throw new MieErrorPersonalizado("El número no puede ser negativo");
  }
  return console.log("la relación a/c es:", a / b);
}
// usar el error personalizado
try {
  verificarAguaCemento("-5", 0);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

//intentar pasar cada valor a float
function aFloat(valor) {
  let resultado = parseFloat(valor);
  if (isNaN(resultado)) {
    throw new Error("la conversión a Float Falló: valor no válido");
  }
  return resultado;
}
try {
  console.log(aFloat("123.45")); // 123.45
  console.log(aFloat("abc")); // Error: la conversión a Float Falló: valor no válido
  console.log(aFloat("4.5")); // 4.5
  console.log(aFloat("NaN")); // Error: la conversión a Float Falló: valor no válido
  console.log(aFloat(null)); // Error: la conversión a Float Falló: valor no válido
  console.log(aFloat(undefined)); // Error: la conversión a Float Falló: valor no válido
  console.log(aFloat("")); // Error: la conversión a Float Falló: valor no válido
} catch (error) {
  console.error("Se ha producido un error:", error.message);
}

/* funcion que verifique si un objeto tiene una propiedad específica y lanzar una excepción
personalizada*/
function verificarPropiedad(objeto, propiedad) {
  if (!objeto.hasOwnProperty(propiedad)) {
    throw new Error(
      `Este es el error personalizado con throw new Error, el objeto no tiene la propiedad: ${propiedad}`
    );
  }
  return objeto[propiedad];
}
try {
  const miObjeto = { nombre: "Juan", edad: 30 };
  console.log(verificarPropiedad(miObjeto, "nombre")); // "Juan"
  console.log(verificarPropiedad(miObjeto, "apellido")); // Error: Este es el error personalizado con throw new Error, el objeto no tiene la propiedad: apellido
} catch (error) {
  console.error(error.message);
}
// fx que realice reintentos en caso de error
function verificarNumeroPar(numero) {
  if (typeof numero !== "number") {
    throw new TypeError("El valor debe ser un número");
  }
  if (numero % 2 !== 0) {
    throw new Error("El número no es par");
  }
  return true;
}
try {
  console.log(verificarNumeroPar(9)); // Error: El número no es par
} catch (error) {
  //si el numero no es par, revisar la operación 10 veces
  for (let i = 0; i < 10; i++) {
    try {
      console.log(verificarNumeroPar(9)); // intenta verificar si el número es par
      break; // si se verifica correctamente, sale del bucle
    } catch (error) {
      if (i === 9) {
        console.error("Se ha alcanzado el límite de intentos:", error.message);
      }
    }
  }
}
