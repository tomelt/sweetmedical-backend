import MedicoRepository from "../repositories/medico.repository.js";
import { MedicoNotFound, MedicoAlreadyExists } from "../errors/medico.errors.js";

export default class MedicoService {
    constructor({medicoRepository = new MedicoRepository()} = {}) {
        this.medicoRepository = medicoRepository;
    }

    toDto(medico) {
        return {
            id: medico._id,
            nombre: medico.nombre,
            matricula: medico.matricula
        };
    }
    
    //Post
    create(medicoData) {
        return this.validarExistencia(medicoData.matricula)
            .then(() => this.medicoRepository.create(medicoData))
            .then((medicoGuardado) => this.toDto(medicoGuardado));
    }

    //Delete
    delete(medicoId) {
        return this.buscarMedicoById(medicoId)
            .then(() => this.medicoRepository.delete(medicoId));
    }

    //---------------------------------------------------------
    buscarMedicoById(medicoId) {
        return this.medicoRepository.findById(medicoId)
            .then((medico) => {
                if (!medico) {
                    throw new MedicoNotFound(medicoId);
                }
                return medico;
            });
    }

    validarExistencia(matricula) {
        return this.medicoRepository.findByMatricula(matricula)
            .then((medico) => {
                if (medico) {
                    throw new MedicoAlreadyExists(matricula);
                }
            });
    }
}