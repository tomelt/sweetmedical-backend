import { MedicoService } from "./medico.service.js";
import { DisponibilidadRepository } from "../repositories/disponibilidad.repository.js"
import { DisponibilidadNotFound, } from "../errors/medico.errores.js";
//PARA QUE SE USA???
import { id } from "zod/v4/locales";

export class DisponibilidadService {
  constructor(
    { disponibilidadRepository = new DisponibilidadRepository(), medicoService = new MedicoService() } = {}) {

    this.disponibilidadRepository = disponibilidadRepository;
    this.medicoService = medicoService
  }

  //Post
  createDisponibilidadHoraria(medicoId, dataDisponibilidad) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

        //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd
        return this.disponibilidadRepository.saveDisponibilidad(medico, dataDisponibilidad);
      })
  }

  //Put
  updateDisponibilidadHoraria(medicoId, disponibilidadId, disponibilidadActualizado) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        this.verificarDisponibilidad(medico, disponibilidadId);

        medico.validarHorarios(disponibilidadActualizado, disponibilidadId);
        medico.actualizarDisponibilidad(
          disponibilidadId,
          disponibilidadActualizado,
        );

        return disponibilidadActualizado;
      })
  }

  //Delete
  deleteHorarioDisponible(medicoId, disponibilidadId) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        this.verificarDisponibilidad(medico, disponibilidadId);
        medico.eliminarDisponibilidad(disponibilidadId);
      })
  }

  //Get Disponibilidades seria mejor nombre tal vez getHorariosDiaSemana
  getHorariosDisponibles(medicoId, diaSemana) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

        let disponibilidades = medico.disponibilidades;

        if (diaSemana) {
          disponibilidades = disponibilidades.filter(
            (d) => d.diaSemana === diaSemana,
          );
        }
        return disponibilidades;
      })
  }

  //Get Disponibilidad seria getHorariosPorIdDisponibilidad
  getDisponibilidadHoraria(medicoId, idDisponibilidad) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        const disponibilidadId = parseInt(idDisponibilidad);
        const disponibilidad = medico.encontrarDisponibilidad(disponibilidadId);

        if (!disponibilidad) throw new DisponibilidadNotFound(idDisponibilidad);

        return disponibilidad;
      })
  }

  verificarDisponibilidad(medico, idDisponibilidad) {
    if (!medico.tieneDisponibilidad(idDisponibilidad))
      throw new DisponibilidadNotFound(idDisponibilidad);
  }
}