import { MedicoRepository } from "../repositories/MedicoRepository.js";
import { DisponibilidadHoraria } from "../models/DisponibilidadHoraria.js";
import { DiaSemana } from "../models/DiaSemana.js";
import { horarioSchema } from "../utils/medicoZod.js";
import {
  InvalidTimeError,
  MedicoNotFound,
  DisponibilidadNotFound,
} from "../errors/MedicoErrores.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
    this.nextIdDisponibilidad = 1;
  }

  //Post
  createHorarioDisponible(medicoId, dataDisponibilidad) {
    const { diaSemana, horaDesde, horaHasta } = dataDisponibilidad;
    const id = this.nextIdDisponibilidad++;

    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta,
      id,
    );

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);

      medico.agregarDisponibilidad(disponibilidad);

      //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd

      return disponibilidad;
    });
  }

  verificarMedico(unMedico, medicoId) {
    if (!unMedico) {
      throw new MedicoNotFound(medicoId);
    }
  }

  //Put
  updateDisponibilidadHoraria(medicoId, idDisponibilidad, horarioActualizado) {
    const { horaDesde, horaHasta } = horarioActualizado;
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      medico.cambiarHorario(idDisponibilidad, horaDesde, horaHasta);

      return horarioActualizado;
    });
  }

  //Delete
  deleteHorarioDisponible(medicoId, idDisponibilidad) {
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      this.verificarExistenciaDisponibilidad(medicoId, idDisponibilidad);
      medico.eliminarDisponibilidad(idDisponibilidad);
    });
  }

  verificarExistenciaDisponibilidad(medicoId, idDisponibilidad) {
    const disponibilidad = this.medicoRepository.existeDisponibilidad(
      medicoId,
      idDisponibilidad,
    );
    if (disponibilidad) {
      throw new DisponibilidadNotFound(idDisponibilidad);
    }
  }

  //Get
  getHorariosDisponibles(medicoId, diaSemana) {
    return this.medicoRepository.findMedicoById(medicoId)
    .then((medico) => {
      this.verificarMedico(medico, medicoId)

      let disponibilidades = medico.disponibilidades

      if (diaSemana) {
        disponibilidades = disponibilidades
        .filter(( d )=> d.diaSemana === diaSemana)
      }
      return disponibilidades
    })
  }
}
