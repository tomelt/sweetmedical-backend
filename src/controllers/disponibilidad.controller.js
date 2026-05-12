import DisponibilidadService from "../services/disponibilidad.service.js"
import medicoValidator from "../validators/medico.validator.js";
export default class DisponibilidadController {
  constructor({ disponibilidadService = new DisponibilidadService() } = {}) {
    this.disponibilidadService = disponibilidadService;
  }

  //Post
  create(req, res, next) {
    const data = zodValidator.validarDisponibilidad(req.body);
    return this.disponibilidadService
      .create(req.params.id, data)
      .then((disponibilidad) => res.status(201).json(disponibilidad))
      .catch(next);
  }

  //Delete
  delete(req, res, next) {
    return this.disponibilidadService
      .delete(req.params.disponibilidadId)
      .then(() => res.status(204).send())
      .catch(next);
  }

  //Get
  findAll(req, res, next) {
    return this.disponibilidadService
      .findAll(req.params.id)
      .then((disponibilidades) => res.status(200).json(disponibilidades))
      .catch(next);
  }

  //Patch
  update(req, res, next) {
    const data = zodValidator.validarDisponibilidadUpdate(req.body);
    return this.disponibilidadService
      .update(req.params.disponibilidadId, data)
      .then((disponibilidad) => res.status(200).json(disponibilidad))
      .catch(next);
  }
}