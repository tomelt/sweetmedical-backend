import {MedicoModel} from "../schemas/bdSchemas/medico.schema.js";
import {DisponibilidadModel} from "../schemas/bdSchemas/disponibilidad.schema.js";

export default class MedicoRepository {
    constructor() {
        this.medicoModel = MedicoModel;
        this.disponibilidadModel = DisponibilidadModel;
    }

    //MEDICO ---------------------------------------------------------------------------------------------------------------------------------
    create(medico) {
        return this.medicoModel.create(medico)
            .then((medico) => {
                return (medico)
            });
    }

    delete(medicoId) {
        return this.medicoModel.findByIdAndUpdate(medicoId, {eliminado: true})
    }

    findMedicoById(id) {
        return this.medicoModel.findById(id)
            .populate('disponibilidades.sede');
    }

    findAll() {
        return this.medicoModel.find({eliminado: false})
            .populate("disponibilidades.sede");
    }

    atiendePractica(idMedico, idPractica) { // para turno service
        return this.medicoModel.findOne({
            _id: idMedico,
            'practicas._id': idPractica,
            'practicas.eliminado': false
        }).then(medico => medico !== null);
    }

    update(medico) {
        return this.medicoModel.findByIdAndUpdate(medico.id, medico, {returnDocument: 'after'}).populate("disponibilidades.sede");
    }

    findByMatricula(matricula) {
        return this.medicoModel.findOne({matricula});
    }

    create(medico) {
        return this.medicoModel.create(medico);
    }

    delete(id) {
        return this.medicoModel.findByIdAndDelete(id);
    }

    createDisponibilidad(disponibilidad) {
        return this.disponibilidadModel.create(disponibilidad).then(disponibilidad => {
            return disponibilidad;
        })
    } // SE PUEDE ELIMINAR XQ SE USA UPDATE??

    findAllDisponibilidades(idMedico) {
        return this.findMedicoById(idMedico).populate("disponibilidades.sede");
    }

    //SERVICIOS -----------------------------------------------------------------------------------------------------------------------------
    addEspecialidad(medicoId, especialidad) {
        return this.medicoModel.findByIdAndUpdate(
            medicoId,
            {
                $addToSet: {
                    especialidades: {
                        _id: especialidad._id,
                        nombre: especialidad.nombre
                    }
                }
            },
            {new: true}
        )
    }

    deleteEspecialidad(medicoId, especialidadId) {
        return this.medicoModel.findOneAndUpdate(
            {
                _id: medicoId,
                "especialidades._id": especialidadId
            },
            {
                $set: {
                    "especialidades.$.eliminado": true
                }
            },
            {new: true}
        );

    }

    addPractica(medicoId, practicaBd) {
        return this.medicoModel.findByIdAndUpdate(
            medicoId,
            {
                $addToSet: {
                    practicas: practicaBd
                }
            },
            {new: true}
        )
    }

    updatePractica(medicoId, practicaId, nuevaPractica) {
        const set = {};

        if (nuevaPractica.duracionTurnoEnMins !== undefined) {
            set["practicas.$.duracionTurnoEnMins"] =
                nuevaPractica.duracionTurnoEnMins;
        }

        if (nuevaPractica.costo !== undefined) {
            set["practicas.$.costo"] = nuevaPractica.costo;
        }

        if (nuevaPractica.codigo !== undefined) {
            set["practicas.$.codigo"] = nuevaPractica.codigo;
        }

        return this.medicoModel.findOneAndUpdate(
            {
                _id: medicoId,
                "practicas._id": practicaId
            },
            {
                $set: set
            },
            {new: true}
        );
    }

    deletePractica(medicoId, practicaId) {
        return this.medicoModel.findOneAndUpdate(
            {
                _id: medicoId,
                "practicas._id": practicaId
            },
            {
                $set: {
                    "practicas.$.eliminado": true
                }
            },
            {new: true}
        );
    }


}

