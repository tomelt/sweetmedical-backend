
export default class Plan {
    constructor(id, nombre, coberturas) {
        this.id = id;
        this.nombre = nombre;
        this.coberturas = coberturas;
    }

    costo(practica) {
        return this.coberturas.find(cobertura => cobertura.cubre(practica)).costo(practica);
    }
}