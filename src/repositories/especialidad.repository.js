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
        return this.especialidadModel.find().populate('practicas')
            .then((especialidades) => {
                return especialidades.map(e => this.toDTO(e))
            });
    }

    findEspecialidad(idEspecialidad) {
        return this.especialidadModel
            .findById(idEspecialidad)
            .populate("practicas", "nombre")
            .then((especialidad) => {
                return this.toDTO(especialidad)
            });
    }

    agregarPractica(idEspecialidad, idPractica) {
        return this.especialidadModel.findByIdAndUpdate(
            idEspecialidad,
            {
                $addToSet: {
                    practicas: idPractica
                }
            },
            {
                new: true
            }
        );
    }

    toDTO(especialidad) {
        return {
            _id: especialidad._id,
            nombre: especialidad.nombre,
            practicas: especialidad.practicas.map(p => ({
                id: p._id,
                nombre: p.nombre,
                codigo: p.codigo
            }))
        }
    }
}