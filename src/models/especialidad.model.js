
export default class Especialidad {
    constructor(id, nombre, practicas) {
        //TODO: REVISAR EL ID
        // this.id = id ?? null;
        this.nombre = nombre;
        this.practicas = practicas ?? [];
    }

    getPracticas() {
        return this.practicas;
    }
}
