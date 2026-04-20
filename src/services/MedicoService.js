import { MedicoRepository } from "../repositories/MedicoRepository.js";
import { DisponibilidadHoraria } from "../models/DisponibilidadHoraria.js";
import { DiaSemana } from "../models/DiaSemana.js";
import { horarioSchema } from "../utils/medicoZod.js";
import { InvalidTimeError, MedicoNotFound } from "../errors/MedicoErrores.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
    this.nextIdDisponibilidad = 1;
  }

  //Post
  createHorarioDisponible(medicoId, nuevoHorario) {
    const { diaSemana, horaDesde, horaHasta } = nuevoHorario;
    const id= this.nextIdDisponibilidad++;
    
    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta,
      id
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
  updateDisponibilidadHoraria(
    medicoId,
    condicionDiaSemana,
    horarioActualizado,
  ) {
    const disponibilidad = new DisponibilidadHoraria(
      condicionDiaSemana,
      horarioActualizado.horaDesde,
      horarioActualizado.horaHasta,
    );

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      this.verificarMedico(medico, medicoId);
      medico.cambiarHorario(condicionDiaSemana, disponibilidad);
      return disponibilidad;
    });
  }

  //Delete
  deleteHorarioDisponible(medicoId, disponibilidadHoraria) {
    this.medicoRepository.existeDisponibilidad(disponibilidadHoraria);

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      verificarMedico(medico, medicoId);
      medico.eliminarDisponibilidad(disponibilidadHoraria);
    });
  }

  existeDisponibilidad(disponibilidadHoraria) {
    if (!this.medicoRepository.existeDisponibilidad(disponibilidadHoraria)) {
      throw new InvalidDisponibilidadError(disponibilidadHoraria);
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
