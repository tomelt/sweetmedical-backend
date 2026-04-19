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
    const result = horarioSchema.safeParse(nuevoHorario);

    if (!result.success) {
      throw new InvalidTimeError();
    }
    console.log(result.data);
    const { diaSemana, horaDesde, horaHasta } = result.data;

    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta,
    );

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      if (!medico) throw new MedicoNotFound(medicoId);

      medico.agregarDisponibilidad(disponibilidad);

      //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd

      return disponibilidad;
    });
  }

  //Put
  updateDisponibilidadHoraria(
    medicoId,
    condicionDiaSemana,
    horarioActualizado,
  ) {
    this.validarIdMedico(medicoId);

    const disponibilidad = new DisponibilidadHoraria(
      condicionDiaSemana,
      horarioActualizado.horaDesde,
      horarioActualizado.horaHasta,
    );

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      medico.cambiarHorario(condicionDiaSemana, disponibilidad);
    });
  }

  validarIdMedico(idMedico) {
    if (!this.medicoRepository.existeId(idMedico)) {
      throw new Error("Id invalido");
    }
  }

  //Delete
  deleteHorarioDisponible(medicoId, disponibilidadHoraria) {
    this.existeId(medicoId);
    this.medicoRepository.existeDisponibilidad(disponibilidadHoraria);

    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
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
