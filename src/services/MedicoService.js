import MedicoRepository from "../repositories/MedicoRepository.js";
import DisponibilidadHoraria from "../models/DisponibilidadHoraria.js";
import diaSemana from "../models/DiaSemana.js";

export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
  }

  //Post
  createHorarioDisponible(medicoId, nuevoHorario) {
    return null;
  }

  //Put
  updateDisponibilidadHoraria(params, body) {
    const id = this.validarIdMedico(params.id);
    const disponibilidadHorariaActualizada = new DisponibilidadHoraria(
      params.diaSemana,
      body.horarioDesde,
      body.horarioHasta,
    );

    return this.medicoRepository.updateDisponibilidadHoraria(
      id,
      disponibilidadHorariaActualizada,
    );
  }

  validarIdMedico(idMedico) {
    if (this.medicoRepository.existeId(idMedico)) {
      throw new Error("Id invalido");
    }
    return idMedico;
  }

  //Delete
  deleteHorarioDisponible(medicoId, horario) {
    return null;
  }

  //Get
  getHorariosDisponiblesByCode(medicoId) {
    return null;
  }
}
