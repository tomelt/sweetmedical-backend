import { MedicoService } from "../services/MedicoService.js";
import { disponibilidadSchema, sedeSchema } from "../utils/medicoZod.js";
import validateZod from "../utils/ValidateZod.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post Disponibilidad
  createDisponibilidadHoraria(req, res) {
    const dataDisponibilidad = validateZod.validarDisponibilidad(req.body);
    
    return this.medicoService
      .createDisponibilidadHoraria(req.params.id, dataDisponibilidad)
      .then((disp) => res.status(201).json(disp));
  }

  //Get Disponibilidades
  getDisponibilidadesHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id);

    const diaSemana = req.query.diaSemana;

    if (diaSemana) {
      validateZod.validarDiaSemana(req.query.diaSemana);
    }

    return this.medicoService
      .getHorariosDisponibles(req.params.id, req.query.diaSemana)
      .then((disponibilidades) => res.status(200).json(disponibilidades));
  }

  //Update Disponibilidad
  updateDisponibilidadHoraria(req, res) {
    const dataHorario = validateZod.validarDisponibilidad(req.body);
    return this.medicoService
      .updateDisponibilidadHoraria(
        req.params.id,
        req.params.idDisponibilidad,
        dataHorario,
      )
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }

  //Delete Disponibilidad
  deleteDisponibilidadHoraria(req, res) {
    validateZod.validarDisponibilidad(req.body);
    return this.medicoService
      .deleteHorarioDisponible(req.params.id, req.params.idDisponibilidad)
      .then((disponibilidad) => res.status(204).json({}));
  }

  //Get Disponibilidad
    getDisponibilidadHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id);
    validateZod.validarIdDisponibilidad(req.params.idDisponibilidad);

    return this.medicoService
      .getDisponibilidadHoraria(req.params.id, req.params.idDisponibilidad)
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }
}
