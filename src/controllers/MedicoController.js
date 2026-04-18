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
  getHorariosDisponiblesByCode(request, response) {
    return null;
  }

  //Put
  updateHorarioDisponible(request, response) {
    return null;
  }

  //Delete
  deleteHorarioDisponible(request, response) {
    return null;
  }
}
