
export default class Plan {
    constructor(id, nombre, obraSocial, coberturas) {
        this.id = id;
        this.nombre = nombre;
        this.obraSocial = obraSocial;
        this.coberturas = coberturas;
    }

    costo(practica) {
        const cobertura = this.coberturas.find(c => c.cubre(practica));
        if (!cobertura) return practica.getCosto();
        return cobertura.costo(practica);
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