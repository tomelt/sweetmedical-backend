import { MedicoService } from "../services/MedicoService.js";
import { paramsSchema, bodySchema } from "./schemas/medicosSchema.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
  createDisponibilidadHoraria(req, res) {
    return null;
  }

  //Get
  getDisponibilidadHorariaByCode(req, res) {
    return null;
  }

  updateDisponibilidadHoraria(req, res) {
    return null;
  }

  //Delete
  deleteDisponibilidadHoraria(req, res) {
    return null;
  }
}
