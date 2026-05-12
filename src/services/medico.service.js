import MedicoRepository from "../repositories/medico.repository.js";
import DisponibilidadHoraria from "../models/disponibilidadHoraria.model.js";
import { MedicoNotFound, DisponibilidadNotFound, MedicoAlreadyExistsError} from "../errors/medico.errors.js";
import TurnoRepository from "../repositories/turno.repository.js";

export default class MedicoService {
  constructor({ medicoRepository = new MedicoRepository(),
               turnoRepository = new TurnoRepository()} = {}) {
    this.medicoRepository = medicoRepository;
    this.turnoRepository = turnoRepository;
  }

  getById(medicoId) {
    return this.medicoRepository.findMedicoById(medicoId)
        .then(medico => {
          if(!medico) throw new MedicoNotFound(medicoId);
          return medico;
        })
  }

  getAll() {
    return this.medicoRepository.findAll().then(medicos => {
      return medicos;
    })
  }

  create(data) {
    return this.validarExistencia(data.matricula)
    .then(() => this.medicoRepository.create(data));
  }

  validarExistenciaId(idMedico) {
    return this.medicoRepository.findMedicoById(idMedico)
      .then(medico => {
        if (!medico) throw new MedicoNotFound(idMedico);
        return medico;
      });
  }

  delete(idMedico) {
    return this.validarExistenciaId(idMedico)
      .then(() => this.medicoRepository.delete(idMedico));
  }

  validarExistencia(matricula) {
    return this.medicoRepository.findByMatricula(matricula)
      .then(medico => {
        if (medico) throw new MedicoAlreadyExistsError(matricula);
    });
  }

  createDisponibilidad(idMedico, data) {
    return this.medicoRepository.findMedicoById(idMedico).then((medico) => {
      if (!medico) throw new MedicoNotFound(idMedico);
      const nuevaDisponibilidad = new DisponibilidadHoraria(data.diaSemana, data.horaDesde, data.horaHasta, data.sede);
      medico.agregarDisponibilidad(nuevaDisponibilidad);
      return this.medicoRepository.update(medico);
    })
    .then(medicoGuardado => medicoGuardado.disponibilidades.at(-1));
  }

  deleteDisponibilidad(idMedico, idDisponibilidad) {
    return this.medicoRepository.findMedicoById(idMedico)
      .then((medico) => {
        if (!medico) throw new MedicoNotFound(idMedico);
        medico.eliminarDisponibilidad(idDisponibilidad);
        return this.medicoRepository.update(medico);
    });
  }

  getTurnosPorIdMedico(idMedico){
    return this.turnoRepository.findTurnoByMedicoId(idMedico);
  }

  getTurnosPorIdMedico(idMedico){
    return this.turnoRepository.findTurnoByMedicoId(idMedico);
  }

  findAllDisponibilidades(idMedico){
    return this.medicoRepository.findAllDisponibilidades(idMedico)
      .then((medico) => {
        if (!medico) throw new MedicoNotFound(idMedico);
        return medico.disponibilidades;
      })
  }

  updateDisponibilidad(idMedico, idDisponibilidad, data) {
    return this.medicoRepository.findMedicoById(idMedico)
      .then(medico => {
        if (!medico) throw new MedicoNotFound(idMedico);
        medico.actualizarDisponibilidad(idDisponibilidad, data);
        return this.medicoRepository.update(medico);
    })
      .then(medicoGuardado => {
        return medicoGuardado.disponibilidades.id(idDisponibilidad);
    });
}

  

}
