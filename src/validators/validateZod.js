import {
  querySchema,
  disponibilidadSchema,
  horarioSchema,
} from "../schemas/medicoZod.js";

import {
  InvalidTimeError,
  MedicoNotFound,
  InvalidDisponibilidadError,
  InvalidadDiaDeSemanaError,
  InvalidId,
} from "../errors/medico.errores.js";

export class ValidateZod {
  constructor() {}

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
