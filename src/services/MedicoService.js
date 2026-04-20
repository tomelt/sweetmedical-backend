import { MedicoRepository } from "../repositories/MedicoRepository.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.js";
import { DiaSemana } from "../models/DiaSemana.js";
import { horarioSchema } from "../utils/medicoZod.js";
import { InvalidTimeError, MedicoNotFound } from "../errors/MedicoErrores.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
  }

  //Post
  createHorarioDisponible(medicoId, nuevoHorario) {
    /*
    const result = horarioSchema.safeParse(nuevoHorario);

    if (!result.success) {
      throw new InvalidTimeError();
    }
    */
    //VER LA DESCONTRUCCION DE HORARIO
    console.log(nuevoHorario);
    const { diaSemana, horaDesde, horaHasta } = nuevoHorario;

    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta,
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
      verificarMedico(medico, medicoId);
      medico.cambiarHorario(condicionDiaSemana, disponibilidad);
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
      throw new Error("Disponibilidad horaria inexistente");
    }
  }

  //Get
  getHorariosDisponiblesByCode(medicoId) {
    return null;
  }
}
