export default class Sede {
  constructor(id, nombre, direccion) {
    this.id = id;
    this.nombre = nombre;
    this.direccion = direccion;
  }

  toDto(){
    return {
      id: this.id,
      nombre: this.nombre,
      direccion: this.direccion
    };
  }

  esSede(sedeId) {
    return this.id === sedeId;
  }
}
