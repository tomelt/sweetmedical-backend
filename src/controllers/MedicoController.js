import { MedicoService } from "../services/MedicoService.js";
import { disponibilidadSchema, sedeSchema } from "../utils/medicoZod.js";
import validateZod from "../utils/ValidateZod.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
  createHorarioDisponible(req, res) {
    const dataDisponibilidad = validateZod.validarDisponibilidad(req.body);
    return this.medicoService
      .createHorarioDisponible(req.params.id, dataDisponibilidad)
      .then((disp) => res.status(201).json(disp));
  }

  //Get
  //creo q no le afecta lo de agregar sede a disponibilidad
  getDisponibilidadHoraria(req, res) {
    validateZod.validarIdMedico(req.params.id);

    const diaSemana = req.query.diaSemana;

    if (diaSemana) {
      validateZod.validarDiaSemana(req.query.diaSemana);
    }

    return this.medicoService
      .getHorariosDisponibles(req.params.id, req.query.diaSemana)
      .then((disponibilidades) => res.status(200).json(disponibilidades));
  }

  //Update
  //le afecta sede???
  updateDisponibilidadHoraria(req, res) {
    const dataHorario = validateZod.validarHorario(req.body);
    return this.medicoService
      .updateDisponibilidadHoraria(
        req.params.id,
        req.params.idDisponibilidad,
        dataHorario,
      )
      .then((disponibilidad) => res.status(200).json(disponibilidad));
  }

  //Delete
  //NO estaria borrando de la lista de disponibilidad del medico
  //no le afecta sede
  deleteDisponibilidadHoraria(req, res) {
    return this.medicoService
      .deleteHorarioDisponible(req.params.id, req.params.idDisponibilidad)
      .then((disponibilidad) => res.status(204).json({}));
  }
}
