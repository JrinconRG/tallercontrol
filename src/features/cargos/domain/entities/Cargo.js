export class Cargo {
  constructor({ id, nombre, descripcion = null, orden = null }) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.orden = orden;
  }

  esIgualA(otroCargo) {
    return this.id === otroCargo.id;
  }

  toString() {
    return this.nombre;
  }
}
