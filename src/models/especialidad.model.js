
export default class Especialidad {
    constructor(id, nombre, practicas) {
        this.id = id ?? null;
        this.nombre = nombre;
        this.practicas = practicas ?? [];
    }

    getPracticas() {
        return this.practicas;
    }
}
