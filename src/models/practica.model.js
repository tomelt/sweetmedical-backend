
export default class Practica {
    constructor(id, codigo, nombre, duracionTurnoEnMins, costo) {
        this.id = id;
        this.codigo = codigo;
        this.nombre = nombre;
        this.duracionTurnoEnMins = duracionTurnoEnMins;
        this.costo = costo;
    }

    esLaMisma(otraPractica) {
        return this.codigo === otraPractica.codigo;
    }

    getDuracionTurnoEnMins() {
        return this.duracionTurnoEnMins;
    }

    getCosto() {
        return this.costo;
    }

    getId() {
        return this.id;
    }
}