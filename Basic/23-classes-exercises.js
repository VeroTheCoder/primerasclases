// clase con al menos dos propiedades
class Concrete {
  constructor(name, project, resistance, water, cement, sand, gravel) {
    this.name = name;
    this.project = project;
    this.resistance = resistance;
    this.water = water;
    this.cement = cement;
    this.sand = sand;
    this.grave = gravel;
  }
  static sum(a, b, c, d) {
    return a + b + c + d;
  }
  //añadiendo un método a la clase que utilice las propiedades
  cantidadAcelerante() {
    console.log(
      "los litros de acelerante recomendados por m3 son:",
      this.cement * 0.03,
      "Litros"
    );
  }
}
let concrete = new Concrete(
  "Shotcrete",
  "tres hermanas",
  450,
  100,
  450,
  250,
  200
);
//mostrar valores de las propiedades
console.log("este concreto es", concrete.name);
console.log("tiene una resistencia de", concrete.resistance, "kg/cm2");
//invocar la fx
concrete.cantidadAcelerante(); // asi se citan las fx /metodos
//usar método estático si cito el let concrete anterior el método estático sigue funcionando
console.log(Concrete.sum(450, 100, 250, 200)); // me muestra la cantidad sin crear una instancia concrete

// herencia
class GrupoCliente {
  constructor(clientName, serviceType, projects) {
    this.clientName = clientName;
    this.serviceType = serviceType;
    this.projects = projects;
  }
  speak() {
    console.log(
      "el cliente",
      this.clientName,
      "lleva estos servicios a cabo",
      this.serviceType,
      "en estos proyectos",
      this.projects
    );
  }
}
class Obra extends GrupoCliente {
  constructor(clientName, ubicacion) {
    super(clientName);
    this.ubicacion = ubicacion;
  }
  indicarObra() {
    console.log("obra", this.clientName, "en construccion en", this.ubicacion);
  }
  //sobre escribir speak
  speak() {
    console.log("esta string en obra reemplaza a la anterior en grupo cliente");
  }
}
let myObra = new Obra("tracsa", "por ahí");
myObra.indicarObra();
myObra.speak();

//clases con getters y setters
class GetSetClient {
  #name1;
  #bankAccount;

  constructor(name1, bankAccount) {
    this.#name1 = name1;
    this.#bankAccount;
    bankAccount;
  }
  get name1() {
    return this.#name1;
  }
  set bankaccount(newBankAccount) {
    this.#bankAccount = newBankAccount;
  }
}
cliente6 = new GetSetClient(1, 2);
console.log(cliente6.name1);
cliente6.bankAccount = 522;
console.log(cliente6.bankAccount);
