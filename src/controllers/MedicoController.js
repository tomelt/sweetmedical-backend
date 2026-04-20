import { MedicoService } from "../services/MedicoService.js";
import { disponibilidadSchema } from "../utils/medicoZod.js";
import validateZod from "../utils/ValidateZod.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
  createHorarioDisponible(req, res) {
    validateZod.validarIdMedico(req.params.id);
    const dataHorario = validateZod.validarDisponibilidad(req.body);
    return this.medicoService
      .createHorarioDisponible(req.params.id, dataHorario)
      .then((disp) => res.status(201).json(disp));
  }

  //Get
  getDisponibilidadHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id)

    const diaSemana = req.query.diaSemana

    if (diaSemana) {
      validateZod.validarDiaSemana(req.query.diaSemana)
    }

    return this.medicoService
    .getHorariosDisponibles(req.params.id, req.query.diaSemana)
    .then((disponibilidades) => res.status(200).json(disponibilidades))
  }




  updateDisponibilidadHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id);
    validateZod.validarDiaSemana(req.query.diaSemana);
    const dataBody = validateZod.validarHorario(req.body);

    return this.medicoService
      .updateDisponibilidadHoraria(req.params.id, req.query.diaSemana, dataBody)
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }

  //Delete
  deleteDisponibilidadHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id);
    const dataHorario = validateZod.validarDisponibilidad(req.body);

    return this.medicoService
      .deleteHorarioDisponible(dataId.id, dataHorario)
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }
}
