import zodValidator from "../validators/zod.validator.js";

export default class DisponibilidadController {
  constructor(disponibilidadService) {
    this.disponibilidadService = disponibilidadService;
  }

  async create(req, res) {
    try {
      const data = zodValidator.validarDisponibilidad(req.body);
      const disponibilidad = await this.disponibilidadService.create(req.params.id, data);
      res.status(201).json(disponibilidad);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.disponibilidadService.delete(req.params.disponibilidadId);
      res.status(204).send();
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ error: error.message });
    }
  }

  async findAll(req, res) {
    try {
      const disponibilidades = await this.disponibilidadService.findAll(req.params.id);
      res.status(200).json(disponibilidades);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const data = zodValidator.validarDisponibilidadUpdate(req.body);
      const disponibilidad = await this.disponibilidadService.update(req.params.disponibilidadId, data);
      res.status(200).json(disponibilidad);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ error: error.message });
    }
  }
  


  
}
