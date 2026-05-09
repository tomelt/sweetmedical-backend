import validateZod from "../esquemas/validateZod.js";
import { MedicoService } from "../services/medico.service.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }
  // Lo elimino?? 
}
