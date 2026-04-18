import MedicoRepository from "../repositories/MedicoRepository.js";

export class MedicoService {
  constructor(medicoRepository = new MedicoRepository()) {
    this.medicoRepository = medicoRepository;
  }

  //Aca por ejemplo deberia llegarme el id del medico en las validaciones

  //Post
  createHorarioDisponible(medicoId, nuevoHorario) {
    return null;
  }

  //Get
  getHorariosDisponiblesByCode(medicoId) {
    return null;
  }

  //Put
  updateHorarioDisponible(medicoId, horario) {
    return null;
  }

  //Delete
  deleteHorarioDisponible(medicoId, horario) {
    return null;
  }

  estaDisponible(medicoId, fechaHora) {
    return null;
  }
}
