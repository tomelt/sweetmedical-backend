import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";

export default class MedicoRepository {
    constructor() {
        this.medicoModel = MedicoModel;
    }

    create(medico) {
        return this.medicoModel.create(medico);
    }

    delete(medicoId) {
        return this.medicoModel.findByIdAndDelete(medicoId);
    }

    findByMatricula(matricula) {
        return this.medicoModel.findOne({ matricula });
    }

    findById(medicoId) {
        return this.medicoModel.findById(medicoId);
    }

    addDisponibilidad(medicoId, disponibilidadId) {
        return this.medicoModel.findByIdAndUpdate(
            medicoId,
            { $push: { disponibilidades: disponibilidadId } },
            { returnDocument: 'after' }
        );
    }

    findAllByMedicoId(idMedico) {
        return this.medicoModel.findById(idMedico)
            .populate('disponibilidades')
            .then((medico) => (medico ? medico.disponibilidades : []));
    }
}