
export default class Plan {
    constructor(id, nombre, obraSocial, coberturas) {
        this.id = id;
        this.nombre = nombre;
        this.obraSocial = obraSocial;
        this.coberturas = coberturas;
    }

    costo(practica) {
        return this.coberturas.find(cobertura => cobertura.cubre(practica)).costo(practica);
    }

    toResumenPlanEnObraSocial() {
        return {
            id: this._id,
            nombre: this.nombre,
        };
    }

    toResumenPlan() {
        return {
            id: this._id,
            nombre: this.nombre,
            obraSocial: this.obraSocial.nombre,
        };
    }
}