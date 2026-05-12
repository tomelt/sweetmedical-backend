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

    getById(medicoId) {
        return this.medicoRepository.findMedicoById(medicoId)
        .then(medico => {
          if(!medico) throw new MedicoNotFound(medicoId);
          return medico;
        });
    }

    getAll() {
      return this.medicoRepository.findAll().then(medicos => {
          return medicos;
      });
    }

    create(medicoData) {
        return this.validarExistencia(medicoData.matricula)
            .then(() => this.medicoRepository.create(medicoData))
            .then((medicoGuardado) => this.toDto(medicoGuardado));
    }

    delete(medicoId) {
        return this.validarMedico(medicoId)
            .then(() => this.medicoRepository.delete(medicoId));
    }

    validarMedico(medicoId) {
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