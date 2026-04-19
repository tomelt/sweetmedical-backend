import { MedicoService } from "../services/MedicoService.js";
import { paramsSchema, bodySchema } from "./schemas/medicosSchema.js";
import * as z from "zod";

export class MedicoController {
  constructor(medicoService = new MedicoService()) {
    this.medicoService = medicoService;
  }

  //Post
  createDisponibilidadHoraria(req, res) {
    return null;
  }

  //Get
  getDisponibilidadHorariaByCode(req, res) {
    return null;
  }

  updateDisponibilidadHoraria = async (req, res) => {
    try {
      const bodyActualizado = this.validarBody(req.body);
      const paramsActualizado = this.validarParams(req.params);

      const disponibilidadHorariaActualizada =
        this.medicoService.updateDisponibilidadHoraria(
          paramsActualizado,
          bodyActualizado,
        );

      return res
        .status(200)
        .json({ status: "succes", data: disponibilidadHorariaActualizada });
    } catch (error) {
      return this.manejarError(res, error);
    }
  };

  validarBody(body) {
    const resultBody = bodySchema.safeParse(body);
    verificarError(resultBody, "Body invalido");
  }

  validarParams(params) {
    const resultParams = paramsSchema.safeParse(params);
    verificarError(resultParams, "Params invalido");
  }

  verificarError(result, mensaje) {
    if (result.error) {
      throw new Error(mensaje);
    }
    return result.data;
  }

  //Delete
  deleteDisponibilidadHoraria(req, res) {
    return null;
  }
}
