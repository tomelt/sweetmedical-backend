import { MedicoRepository } from "../repositories/medico.repository.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import { MedicoNotFound, DisponibilidadNotFound, } from "../errors/medico.errores.js";
import TurnoRepository from "../repositories/turno.repository.js";
//PARA QUE SE USA???
import { id } from "zod/v4/locales";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository(),
               turnoRepository = new TurnoRepository()} = {}) {
    this.medicoRepository = medicoRepository;
    this.turnoRepository = turnoRepository;
    this.nextIdDisponibilidad = 1;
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
  updateDisponibilidadHoraria(medicoId, disponibilidadId, disponibilidadActualizado) {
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

  getTurnosPorIdMedico(idMedico){
    return this.turnoRepository.findTurnoByMedicoId(idMedico);
  }

  verificarMedico(unMedico, medicoId) {
    if (!unMedico) {
      throw new MedicoNotFound(medicoId);
    }
  }

  verificarDisponibilidad(idDisponibilidad) {
    if (!this.medicoRepository.existeDisponibilidad(idDisponibilidad)) {
      throw new DisponibilidadNotFound(idDisponibilidad);
    }
  }
}
