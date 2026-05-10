import zodValidator from "../validators/zod.validator.js";

export default class DisponibilidadController {
  constructor(disponibilidadService) {
    this.disponibilidadService = disponibilidadService;
  }

  async create(req, res, next) {
    try {
      const data = zodValidator.validarDisponibilidad(req.body);
      const disponibilidad = await this.disponibilidadService.create(req.params.id, data);
      res.status(201).json(disponibilidad);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await this.disponibilidadService.delete(req.params.disponibilidadId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async findAll(req, res, next) {
    try {
      const disponibilidades = await this.disponibilidadService.findAll(req.params.id);
      res.status(200).json(disponibilidades);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = zodValidator.validarDisponibilidadUpdate(req.body);
      const disponibilidad = await this.disponibilidadService.update(req.params.disponibilidadId, data);
      res.status(200).json(disponibilidad);
    } catch (error) {
      next(error);
    }
  }
  


  
}
