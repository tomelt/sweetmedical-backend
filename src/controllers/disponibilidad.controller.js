import zodValidator from "../validators/zod.validator.js";

export default class DisponibilidadController {
  constructor(disponibilidadService) {
    this.disponibilidadService = disponibilidadService;
  }

  create(req, res, next) {
    const data = zodValidator.validarDisponibilidad(req.body);
    return this.disponibilidadService
      .create(req.params.id, data)
      .then((disponibilidad) => {
        return res.status(201).json(disponibilidad.toDto());
      })
      .catch(next);
  }

  delete(req, res, next) {
    return this.disponibilidadService
      .delete(req.params.disponibilidadId)
      .then(() => res.status(204).send())
      .catch(next);
  }

  findAll(req, res, next) {
    return this.disponibilidadService
      .findAll(req.params.id)
      .then((disponibilidades) => res.status(200).json(disponibilidades.map((d) => d.toDto())))
      .catch(next);
  }

  update(req, res, next) {
    const data = zodValidator.validarDisponibilidadUpdate(req.body);
    return this.disponibilidadService
      .update(req.params.disponibilidadId, data)
      .then((disponibilidad) => res.status(200).json(disponibilidad.toDto()))
      .catch(next);
  }
}
