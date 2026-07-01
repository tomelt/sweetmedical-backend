import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";
export default class MedicoRepository {
    constructor() {
        this.medicoModel = MedicoModel;
    }

    //MEDICO ---------------------------------------------------------------------------------------------------------------------------------
    create(medico) {
        return this.medicoModel.create(medico);
    }

    delete(medicoId) {
        return this.medicoModel.findByIdAndUpdate(medicoId, { eliminado: true })
    }

    findByUsuarioId(usuarioId) {
        return this.medicoModel.findOne({ usuario: usuarioId });
    }

    findMedicoById(id) {
        return this.medicoModel.findById(id)
            .populate('disponibilidades.sede')
            .populate({
                path: 'especialidades.especialidad',
                populate: {
                    path: 'practicas'
                }
            })
            .populate('practicas.practica');
    }

    findAll() {
        return this.medicoModel.find({ eliminado: false })
            .populate("disponibilidades.sede")
            .populate('especialidades.especialidad')
            .populate('practicas.practica');
    }

    atiendePractica(idMedico, idPractica) { // para turno service
        return this.medicoModel.findOne({
            _id: idMedico,
            'practicas._id': idPractica,
            'practicas.eliminado': false
        }).then(medico => medico !== null);
    }

    update(medico) {
        return this.medicoModel.findByIdAndUpdate(medico.id, medico, { new: true }).populate("disponibilidades.sede");
    }

    findByMatricula(matricula) {
        return this.medicoModel.findOne({ matricula });
    }

    findAllDisponibilidades(idMedico) {
        return this.findMedicoById(idMedico);
    }

    //SERVICIOS -----------------------------------------------------------------------------------------------------------------------------
    addEspecialidad(medicoId, especialidadId) {
        return this.medicoModel.findOneAndUpdate(
            {
                _id: medicoId,
                "especialidades.especialidad": especialidadId
            },
            {
                $set: { "especialidades.$.eliminado": false }
            },
            { new: true }
        ).then((medico) => {
            if (medico) return medico; 

            
            return this.medicoModel.findByIdAndUpdate(
                medicoId,
                {
                    $push: {
                        especialidades: {
                            especialidad: especialidadId,
                        }
                    }
                },
                { new: true }
            );
        });
    }

deleteEspecialidad(medicoId, especialidadId) {
    return this.medicoModel.findOneAndUpdate(
        {
            _id: medicoId,
            "especialidades.especialidad": especialidadId
        },
        {
            $set: {
                "especialidades.$.eliminado": true
            }
        },
        { new: true }
    );
}

addPractica(medicoId, practicaBd) {
    return this.medicoModel.findOneAndUpdate(
        {
            _id: medicoId,
            "practicas.practica": practicaBd.practica
        },
        {
            $set: {
                "practicas.$.eliminado": false,
                "practicas.$.especialidad": practicaBd.especialidad,
                "practicas.$.nombre": practicaBd.nombre,
                "practicas.$.codigo": practicaBd.codigo,
                "practicas.$.duracionTurnoEnMins": practicaBd.duracionTurnoEnMins,
                "practicas.$.costo": practicaBd.costo,
            }
        },
        { new: true }
    ).then((medico) => {
        if (medico) return medico;

        return this.medicoModel.findByIdAndUpdate(
            medicoId,
            {
                $push: { practicas: practicaBd }
            },
            { new: true }
        );
    });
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

    return this.medicoModel.findOneAndUpdate(
        {
            _id: medicoId,
            "practicas._id": practicaId
        },
        {
            $set: set
        },
        { new: true }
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
        { new: true }
    );
}

deletePracticasByEspecialidad(medicoId, especialidadId) {
    return this.medicoModel.findByIdAndUpdate(
        medicoId,
        {
            $set: {
                "practicas.$[elem].eliminado": true
            }
        },
        {
            arrayFilters: [{ "elem.especialidad": especialidadId, "elem.eliminado": false }],
            new: true
        }
    );
}

}

