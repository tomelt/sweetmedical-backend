import {
  ReservarTurnoReqSchema,
  FiltroTurnosDisponibles,
  ActualizarEstadoReqSchema,
} from "../schemas/turno.schemas.js";
import { ValidationError } from "../errors/turno.errors.js";

export class TurnoValidator {
  validarReservaTurno(body) {
    const result = ReservarTurnoReqSchema.parseAsync(body);
    if (!result.success) {
      throw new ValidationError("Datos de reserva inválidos", result.error.issues);
    }
    return result.data;
  }

  validarFiltroTurnosDisponibles(params) {
    return FiltroTurnosDisponibles.safeParseAsync(params)
        .then(result => {

          if(!result.success) {
            throw new ValidationError("Parámetros inválidos", result.error.issues);
          }

          return result.data;
        })
  }

  validarActualizarEstado(body) {
    const result = ActualizarEstadoReqSchema.parseAsync(body);
    if (!result.success) {
      throw new ValidationError("Datos de actualización inválidos",result.error.issues);
    }
    return result.data;
  }
}

export default new TurnoValidator();
