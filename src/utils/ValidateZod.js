import {
  paramsSchema,
  querySchema,
  disponibilidadSchema,
  horarioSchema,
} from "./medicoZod.js";

import {
  InvalidTimeError,
  MedicoNotFound,
  InvalidDisponibilidadError,
  InvalidadDiaDeSemanaError,
} from "../errors/MedicoErrores.js";

export class ValidateZod {
  constructor() {}

  //TODO abstraer
  validarIdMedico(idMedico) {
    const resultadoId = paramsSchema.safeParse(idMedico);
    if (!resultadoId.success) {
      throw new MedicoNotFound(idMedico);
    }
  }

  validarHorario(horario) {
    const resultadoHorario = horarioSchema.safeParse(horario);
    if (!resultadoHorario.success) {
      throw new InvalidTimeError();
    }
    return resultadoHorario.data;
  }

  validarDiaSemana(unDiaDeLaSemana) {
    const resultadoDiaSemana = querySchema.safeParse(unDiaDeLaSemana);
    if (!resultadoDiaSemana.success) {
      throw new InvalidadDiaDeSemanaError(unDiaDeLaSemana);
    }
  }

  validarDisponibilidad(unaDisponibilidad) {
    const resultadoDisponibilidad =
      disponibilidadSchema.safeParse(unaDisponibilidad);
    if (!resultadoDisponibilidad.success) {
      throw new InvalidDisponibilidadError(unaDisponibilidad);
    }
    return resultadoDisponibilidad.data;
  }
}

//Instancia compartida
export default new ValidateZod();
