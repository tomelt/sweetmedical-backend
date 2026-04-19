import { MedicoService } from "../services/MedicoService.js";
import { paramsSchema, bodySchema } from "../utils/medicoZod.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
 createHorarioDisponible(req, res) {
        return this.medicoService
            .createHorarioDisponible(req.params.id, req.body)
            .then(disp => res.status(201).json(disp))
            .catch(err => res.status(400).json({ error: err.message }))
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
