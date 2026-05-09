import validateZod from "../esquemas/validateZod.js";
import { DisponibilidadService } from "../services/disponibilidad.service.js";

export class DisponibilidadController {
  constructor({ disponibilidadService = new DisponibilidadService() } = {}) {
    this.disponibilidadService = disponibilidadService;
  }

  //Post Disponibilidad
  createDisponibilidadHoraria(req, res) {
    const dataDisponibilidad = validateZod.validarDisponibilidad(req.body);

    return this.disponibilidadService
      .createDisponibilidadHoraria(req.params.id, dataDisponibilidad)
      .then((disp) => res.status(201).json(disp));
  }

  //Get Disponibilidades
  getDisponibilidadesHoraria(req, res) {
    const diaSemana = req.query.diaSemana;

    if (diaSemana) {
      validateZod.validarDiaSemana(req.query.diaSemana);
    }

    return this.disponibilidadService
      .getHorariosDisponibles(req.params.id, req.query.diaSemana)
      .then((disponibilidades) => res.status(200).json(disponibilidades));
  }

  //Get Disponibilidad
  getDisponibilidadHoraria(req, res) {
    return this.disponibilidadService
      .getDisponibilidadHoraria(req.params.id, req.params.idDisponibilidad)
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }

  updateDisponibilidadHoraria(req, res) {
    const dataHorario = validateZod.validarDisponibilidad(req.body);
    return this.disponibilidadService
      .updateDisponibilidadHoraria(req.params.id, req.params.idDisponibilidad, dataHorario)
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }

  deleteDisponibilidadHoraria(req, res) {
    return this.disponibilidadService
      .deleteHorarioDisponible(req.params.id, req.params.idDisponibilidad)
      .then(() => res.status(204).json({}));
  }
}
