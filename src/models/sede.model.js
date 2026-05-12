export default class Sede {
  constructor(id, nombre, direccion) {
    this.id = id;
    this.nombre = nombre;
    this.direccion = direccion;
  }

  esSede(sedeId) {
    return this.id === sedeId;
  }
}
