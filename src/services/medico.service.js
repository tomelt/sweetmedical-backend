import { MedicoRepository } from "../repositories/medico.repository.js";
import { MedicoNotFound } from "../errors/medico.errores.js";
import Medico from "../models/medico.model.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
  }

  toDTO(medico) {
    return {
      id: medico._id,
      nombre: medico.nombre,
      matricula: medico.matricula
    };
  }

  buscarMedicoById(medicoId) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      if (!medico) {
        throw new MedicoNotFound(medicoId);
      }

      return medico;
    })
  }

  create(medicoData) {
    const { nombre, matricula } = medicoData;
    const medico = new Medico(nombre, matricula);

    this.validarExistencia(nombre)
    return this.medicoRepository.save(medico)
      .then((medico) => {
        return this.toDTO(medico);
      })
  }

  validarExistencia(nombre) {
    return this.medicoRepository.findByName(nombre)
      .then((exite) => {

        //TODO ERROR HANDLER
        if (existente) {
          throw new ConflictError(`Ya existe un medico con el nombre ${nombre}`);
        }
      })
  }
}

