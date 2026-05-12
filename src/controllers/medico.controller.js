import ZodMedicoValidator from "../validators/medico.validator.js";
import MedicoService from "../services/medico.service.js";

export default class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
  create(req, res, next) {
    return ZodMedicoValidator.validarMedico(req.body)
    .then(data => this.medicoService.create(data))
    .then(medico => res.status(201).json(medico.toDto()))
    .catch(next);
  }

  //Delete
  delete(req, res, next) {
    return this.medicoService
      .delete(req.params.id)
      .then(() => res.status(204).send())
      .catch(next);
  }

  getTurnosMedico(req, res) {
    return this.medicoService.getTurnosPorIdMedico(req.params.id)
      .then(turnos => res.status(200).json(turnos));
  }
}
