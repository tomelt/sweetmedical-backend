import validateZod from "../esquemas/validateZod.js";
import { MedicoService } from "../services/medico.service.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }
  
  create(req, res) {
    return this.medicoService
      .create(req.body)
      .then((disp) => res.status(201).json(disp));
  }
}
