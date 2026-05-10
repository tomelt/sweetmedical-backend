import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";

export default class MedicoRepository {
    constructor() {
        this.medicoModel = MedicoModel;
    }

    async create(medico) {
        return await this.medicoModel.create(medico);
    }

    async delete(medicoId) {
        await this.medicoModel.findByIdAndDelete(medicoId);
    }

    async findByMatricula(matricula) {
        return await this.medicoModel.findOne({ matricula });
    }

    async findById(medicoId) {
        return await this.medicoModel.findById(medicoId);
    }

    // medico.repository.js
    async addDisponibilidad(medicoId, disponibilidadId) {
        return await this.medicoModel.findByIdAndUpdate(medicoId, 
            {$push: { disponibilidades: disponibilidadId }}, 
            { returnDocument: 'after' });
    }

    async findAllByMedicoId(idMedico) {
        const medico = await this.medicoModel.findById(idMedico).populate('disponibilidades');
        return medico ? medico.disponibilidades : [];
    }


}