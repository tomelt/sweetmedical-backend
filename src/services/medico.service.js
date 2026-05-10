import { MedicoNotFound, MedicoAlreadyExists } from "../errors/medico.errors.js";

export default class MedicoService {
    constructor(medicoRepository) {
        this.medicoRepository = medicoRepository;
    }

    toDto(medico) {
        return {
            id: medico._id,
            nombre: medico.nombre,
            matricula: medico.matricula
        };
    }

    async create(medicoData) {
        await this.validarExistencia(medicoData.matricula);
        const medicoGuardado = await this.medicoRepository.create(medicoData);
        return this.toDto(medicoGuardado);
    }

    async delete(medicoId) {
        const medico = await this.validarMedico(medicoId);
        await this.medicoRepository.delete(medicoId);
    }

    async validarMedico(medicoId) {
        const medico = await this.medicoRepository.findById(medicoId);
        if (!medico) {
            throw new MedicoNotFound(medicoId);
        }
        return medico;
    }

    async validarExistencia(matricula) {
        const medico = await this.medicoRepository.findByMatricula(matricula);
        if (medico) {
            throw new MedicoAlreadyExists(matricula);
        }
    }
}