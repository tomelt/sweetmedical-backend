import { MedicoRepository } from "../repositories/MedicoRepository.js";
import { DisponibilidadHoraria } from "../models/DisponibilidadHoraria.js";
import { DiaSemana } from "../models/DiaSemana.js";
import { horarioSchema } from "../utils/medicoZod.js";
import {
  InvalidTimeError,
  MedicoNotFound,
  DisponibilidadNotFound,
} from "../errors/MedicoErrores.js";
import { Sede } from "../models/Sede.js";
import { id } from "zod/v4/locales";
export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
    this.nextIdDisponibilidad = 1;
  }

  //Post
  createDisponibilidadHoraria(medicoId, dataDisponibilidad) {
    const { diaSemana, horaDesde, horaHasta, sede } = dataDisponibilidad;
    const nSede = new Sede(sede.id, sede.nombre, sede.direccion);

    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta,
      nSede,
      this.nextIdDisponibilidad,
    );

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);

      medico.agregarDisponibilidad(disponibilidad);

      //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd

      this.nextIdDisponibilidad++;
      return disponibilidad;
    });
  }

  //Put
  updateDisponibilidadHoraria(
    medicoId,
    idDisponibilidad,
    disponibilidadActualizado,
  ) {
    const disponibilidadId = parseInt(idDisponibilidad);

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
  deleteHorarioDisponible(medicoId, idDisponibilidad) {
    const disponibilidadId = parseInt(idDisponibilidad);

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
    }
  }

  verificarDisponibilidad(idDisponibilidad) {
    if (!this.medicoRepository.existeDisponibilidad(idDisponibilidad)) {
      throw new DisponibilidadNotFound(idDisponibilidad);
    }
  }
}
