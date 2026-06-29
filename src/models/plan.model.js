
export default class Plan {

    constructor(id, nombre, coberturasEspecialidad, coberturasPractica) {
        this.id = id;
        this.nombre = nombre;
        this.coberturasEspecialidad = coberturasEspecialidad ?? null;
        this.coberturasPractica = coberturasPractica ?? null;
    }

    toDto() {
        return {
            id: this.id,
            nombre: this.nombre,
            coberturasEspecialidad: this.coberturasEspecialidad,
            coberturasPractica: this.coberturasPractica
        };
    }

    obtenerCoberturaEspecialidad(especialidad, practica) {
        return this.coberturasEspecialidad.find(cobertura => cobertura.especialidad === especialidad).costoFinal(practica);
    }

    obtenerCoberturaPractica(practica) {
        return this.coberturasPractica.find(cobertura => cobertura.practica === practica).costoFinal();
    }

    calcularCosto(practica) {
        return 0;
    }
}