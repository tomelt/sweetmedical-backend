export default class ObraSocial {
    constructor(id, nombre, planes = []) {
        this.id = id;
        this.nombre = nombre;
        this.planes = planes;
    }

    toResumenObraSocial() {
        return {
            id: this._id,
            nombre: this.nombre,
            planes: this.planes.map(plan => plan.toResumenPlanEnObraSocial()),
        };
    }
}