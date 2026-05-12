import ZodDisponibilidadValidator from "../validators/disponibilidad.validator.js";
import MedicoService from "../services/medico.service.js";

export default class DisponibilidadController {
  constructor({ medicoService = new MedicoService()} = {}) {
    this.medicoService = medicoService;
  }

  //Post
  create(req, res, next) {
    return ZodDisponibilidadValidator.validarDisponibilidad(req.body)
      .then((data) => this.medicoService.createDisponibilidad(req.params.id, data))
      .then((disponibilidad) => res.status(201).json(disponibilidad.toDto()))
      .catch(next);
  }

  //Delete
  delete(req, res, next) {
    return this.medicoService
      .deleteDisponibilidad(req.params.id, req.params.idDisponibilidad)
      .then(() => res.status(204).send())
      .catch(next);
  }

  //Get
  findAll(req, res, next) {
    return this.medicoService
      .findAllDisponibilidades(req.params.id)
      .then((disponibilidades) => res.status(200).json(disponibilidades.map((d) => d.toDto())))
      .catch(next);
  }

  //Patch
  update(req, res, next) {
    return ZodDisponibilidadValidator.validarDisponibilidadUpdate(req.body)
      .then((data) => this.medicoService.updateDisponibilidad(req.params.id, req.params.idDisponibilidad, data))
      .then((disponibilidad) => res.status(200).json(disponibilidad.toDto()))
      .catch(next);
  }
}
