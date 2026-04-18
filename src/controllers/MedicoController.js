import { MedicoService } from "../services/MedicoService.js";

export class MedicoController {
  constructor(medicoService = new MedicoService()) {
    this.medicoService = medicoService;
  }

  //Post
  createHorarioDisponible(request, response) {
    return null;
  }

  //Get
  getHorariosDisponiblesByCode(code) {
    return null;
  }

  //Put
  updateHorarioDisponible(request, response) {
    return null;
  }

  //Delete
  deleteHorarioDisponible(code) {
    return null;
  }
}
