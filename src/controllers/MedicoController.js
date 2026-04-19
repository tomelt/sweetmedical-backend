import { MedicoService } from "../services/MedicoService.js";
import {
  paramsSchema,
  querySchema,
  bodySchema,
  horarioSchema,
} from "../utils/medicoZod.js";

export class MedicoController {
  constructor({ medicoService = new MedicoService() } = {}) {
    this.medicoService = medicoService;
  }

  //Post
  createHorarioDisponible(req, res) {
    return this.medicoService
      .createHorarioDisponible(req.params.id, req.body)
      .then((disp) => res.status(201).json(disp))
      .catch((err) => res.status(400).json({ error: err.message }));
  }

  //Get
  getDisponibilidadHorariaByCode(req, res) {
    return null;
  }

  updateDisponibilidadHoraria(req, res) {
    const dataId = this.validarId(req.params.id);
    const dataCondicionDiaSemana = this.validarCondicionDiaSemana(
      req.query.diaSemana,
    );
    const dataBody = this.validarBody(req.body);

    return this.medicoService
      .updateDisponibilidadHoraria(
        dataId.id,
        dataCondicionDiaSemana.diaSemana,
        dataBody,
      )
      .then((disponibilidad) => res.status(200).json(disponibilidad))
      .catch((error) => res.status(400).json({ error: error.message }));
  }

  validarId(idMedico) {
    const resultadoId = paramsSchema.safeParse(idMedico);
    return this.verificarError(resultadoId, "Id invalido");
  }

  validarCondicionDiaSemana(diaSemana) {
    const resultadoDiaSemana = querySchema.safeParse(diaSemana);
    return this.verificarError(resultadoDiaSemana, "Dia de Semana invalido");
  }

  validarBody(body) {
    const resultadoBody = bodySchema.safeParse(body);
    return this.verificarError(resultadoBody, "Body invalido");
  }

  validarBodyCompleto(bodyCompleto) {
    const resultadoBodyCompelto = bodySchema.safeParse(bodyCompleto);
    return this.verificarError(resultadoBodyCompelto, "Body Completo invalido");
  }

  verificarError(resultado, mensaje) {
    if (resultado.error) {
      throw new Error(mensaje);
    }
    return resultado.data;
  }

  //Delete
  deleteDisponibilidadHoraria(req, res) {
    const dataId = this.validarId(req.params.id);
    const dataBodyCompleto = this.validarBodyCompleto(req.body);

    return this.medicoService
      .deleteHorarioDisponible(dataId.id, dataBodyCompleto)
      .then((disponibilidad) => res.status(200).json(disponibilidad))
      .catch((error) => res.status(404).json({ error: error.message }));
  }
}
