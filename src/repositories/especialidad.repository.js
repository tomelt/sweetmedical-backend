import { EspecialidadModel } from "../schemas/bdSchemas/especialidad.schema.js";

export default class EspecialidadRepository {
    constructor() {
        this.especialidadModel = EspecialidadModel;
    }

    createEspecialidad(nuevaEspecialidad) {
        return this.especialidadModel
            .create(nuevaEspecialidad)
            .then((especialidad) => {
                return this.toDTO(especialidad)
            })
    }
    findEspecialidades() {
        return this.especialidadModel.find().select('_id nombre');
    }

    findEspecialidad(idEspecialidad) {
        return this.especialidadModel.findById(idEspecialidad).select('_id nombre');
    }

    toDTO(especialidad) {
        return {
            _id: especialidad._id,
            nombre: especialidad.nombre,
            practicas: especialidad.practicas
        }
    }
}