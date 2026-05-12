<<<<<<< HEAD
import { MedicoNotFound, MedicoAlreadyExists } from "../errors/medico.errors.js";

export default class MedicoService {
    constructor(medicoRepository) {
        this.medicoRepository = medicoRepository;
=======
import { MedicoRepository } from "../repositories/medico.repository.js";
import { MedicoNotFound, DisponibilidadNotFound, } from "../errors/medico.errores.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
    this.nextIdDisponibilidad = 1;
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

  //Post
  createDisponibilidadHoraria(medicoId, dataDisponibilidad) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd
      return this.medicoRepository.saveDisponibilidad(medico, dataDisponibilidad);
    });
  }

  //Put
  updateDisponibilidadHoraria(
    medicoId,
    disponibilidadId,
    disponibilidadActualizado,
  ) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      this.verificarDisponibilidad(disponibilidadId);
      medico.validarHorarios(disponibilidadActualizado, disponibilidadId);
      medico.actualizarDisponibilidad(
        disponibilidadId,
        disponibilidadActualizado,
      );

      return disponibilidadActualizado;
    });
  }

  //Delete
  deleteHorarioDisponible(medicoId, disponibilidadId) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      this.verificarDisponibilidad(disponibilidadId);

      medico.eliminarDisponibilidad(disponibilidadId);
    });
  }

  //Get Disponibilidades seria mejor nombre tal vez getHorariosDiaSemana
  getHorariosDisponibles(medicoId, diaSemana) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);

      let disponibilidades = medico.disponibilidades;

      if (diaSemana) {
        disponibilidades = disponibilidades.filter(
          (d) => d.diaSemana === diaSemana,
        );
      }
      return disponibilidades;
    });
  }

  //Get Disponibilidad seria getHorariosPorIdDisponibilidad
  getDisponibilidadHoraria(idMedico, idDisponibilidad) {
    return this.medicoRepository.findMedicoById(idMedico).then((medico) => {
      this.verificarMedico(medico, idMedico);

      const disponibilidadId = parseInt(idDisponibilidad);
      const disponibilidad = medico.encontrarDisponibilidad(disponibilidadId);

      if (!disponibilidad) throw new DisponibilidadNotFound(idDisponibilidad);

      return disponibilidad;
    });
  }

  verificarMedico(unMedico, medicoId) {
    if (!unMedico) {
      throw new MedicoNotFound(medicoId);
>>>>>>> 21-feature-busqueda-filtrada
    }

    toDto(medico) {
        return {
            id: medico._id,
            nombre: medico.nombre,
            matricula: medico.matricula
        };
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